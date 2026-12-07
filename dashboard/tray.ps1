# United Beats tray controller (Windows).
# Right-click the tray icon: start/stop each project server (BelowNormal priority),
# open the dashboard, or Quit - Quit stops every server THIS tray started, then exits.
# Usage: powershell -ExecutionPolicy Bypass -File dashboard\tray.ps1
# Self-test (no icon): ...\tray.ps1 -ListOnly
param([switch]$ListOnly)

$Root = Split-Path -Parent $PSScriptRoot  # unitedbeats/
$Workspace = Split-Path -Parent $Root
$LogDir = Join-Path $env:TEMP 'ub_logs'
New-Item -ItemType Directory -Force $LogDir | Out-Null

$Apps = @(
  @{ Name = 'AngelAgent backend'; Port = 4173; File = 'node'; Args = @('backend\src\server.js'); Work = (Join-Path $Workspace 'AngelAgent') },
  @{ Name = 'MasterBeat game';  Port = 4174; File = 'node'; Args = @('game\server.js');    Work = (Join-Path $Workspace 'masterbeat') },
  @{ Name = 'HyperBeat game';   Port = 4175; File = 'node'; Args = @('game\server.js');    Work = (Join-Path $Workspace 'hyperbeat') },
  @{ Name = 'DANCE game';       Port = 4176; File = 'node'; Args = @('game\server.js');    Work = (Join-Path $Workspace 'dance') }
)
$script:Running = @{}  # name -> Process

# Windows env quirk: when both 'Home' and 'HOME' exist (user-scope 'HOME' set via
# setx while another tool defines 'Home'), Start-Process throws
# "Item has already been added. Key in dictionary: 'Home' Key being added: 'HOME'".
# Dedupe once at startup - caught live 2026-12-06 when relaunching the services
# by hand; the tray's own Start-App would hit the same wall.
if ((Test-Path Env:Home) -and (Test-Path Env:HOME)) { Remove-Item Env:HOME -ErrorAction SilentlyContinue }

function Start-App($app) {
  if ($script:Running.ContainsKey($app.Name) -and -not $script:Running[$app.Name].HasExited) { return }
  # Port-first reality check: services started outside the tray (session
  # restarts, manual launches) own the port but are invisible to
  # $script:Running - starting a second copy would only fail to bind. ADOPT
  # the live listener so per-app Stop / Stop All manage it like our own child.
  $ownerPid = $null
  try {
    $ownerPid = (Get-NetTCPConnection -LocalPort $app.Port -State Listen -ErrorAction SilentlyContinue | Select-Object -First 1).OwningProcess
  } catch {}
  if ($ownerPid) {
    $ext = Get-Process -Id $ownerPid -ErrorAction SilentlyContinue
    if ($ext) {
      $script:Running[$app.Name] = $ext
      Write-Host "ADOPTED $($app.Name) pid=$($ext.Id) (already listening on :$($app.Port) from outside the tray - Stop now manages it)"
      return
    }
  }
  if (-not (Test-Path $app.Work)) { Write-Host "MISSING: $($app.Work)"; return }
  $out = Join-Path $LogDir ("{0}.out.log" -f ($app.Name -replace ' ', '_'))
  $err = Join-Path $LogDir ("{0}.err.log" -f ($app.Name -replace ' ', '_'))
  # File-redirected logs (watchable with Get-Content -Wait), hidden window, BelowNormal.
  $p = Start-Process -FilePath $app.File -ArgumentList $app.Args -WorkingDirectory $app.Work `
    -RedirectStandardOutput $out -RedirectStandardError $err -WindowStyle Hidden -PassThru
  try { $p.PriorityClass = [System.Diagnostics.ProcessPriorityClass]::BelowNormal } catch {}
  $script:Running[$app.Name] = $p
  Write-Host "STARTED $($app.Name) pid=$($p.Id) port=$($app.Port) (BelowNormal), logs: $out / $err"
}
function Stop-App($app) {
  $p = $script:Running[$app.Name]
  if ($p -and -not $p.HasExited) { $p.Kill(); $p.WaitForExit(3000) | Out-Null }
  $script:Running.Remove($app.Name)
  # Fallback to the port owner: if we tracked nothing (or our child died while
  # an external process took the port), stop whatever still listens so
  # "Stop All" genuinely frees the ports. The ports ARE the app identity here
  # (4173-4176), so port ownership is the correct kill target.
  $ownerPid = $null
  try {
    $ownerPid = (Get-NetTCPConnection -LocalPort $app.Port -State Listen -ErrorAction SilentlyContinue | Select-Object -First 1).OwningProcess
  } catch {}
  if ($ownerPid) {
    Stop-Process -Id $ownerPid -Force -ErrorAction SilentlyContinue
    Write-Host "STOPPED $($app.Name) (external pid=$ownerPid on :$($app.Port))"
    return
  }
  Write-Host "STOPPED $($app.Name)"
}
function Stop-All { foreach ($a in $Apps) { Stop-App $a } }

if ($ListOnly) {
  Write-Host 'United Beats tray - apps:'
  $Apps | ForEach-Object { Write-Host (" - {0} :{1} ({2} {3} in {4})" -f $_.Name, $_.Port, $_.File, ($_.Args -join ' '), $_.Work) }
  Write-Host 'Menu: Open Dashboard | Start All | Stop All | per-app Start/Stop | Quit (= Stop All + exit)'
  return
}

Add-Type -AssemblyName System.Windows.Forms
$icon = [System.Windows.Forms.NotifyIcon]::new()
$icon.Text = 'United Beats Control Center'
$icon.Icon = [System.Drawing.SystemIcons]::Application
$menu = [System.Windows.Forms.ContextMenuStrip]::new()
[void]$menu.Items.Add('Open Dashboard', $null, { Start-Process (Join-Path $PSScriptRoot 'index.html') })
[void]$menu.Items.Add('Start All (BelowNormal)', $null, { $Apps | ForEach-Object { Start-App $_ } })
[void]$menu.Items.Add('Stop All', $null, { Stop-All })
[void]$menu.Items.Add('-')
foreach ($a in $Apps) {
  $app = $a
  $sub = [System.Windows.Forms.ToolStripMenuItem]::new($app.Name)
  [void]$sub.DropDownItems.Add('Start', $null, { Start-App $app }.GetNewClosure())
  [void]$sub.DropDownItems.Add('Stop', $null, { Stop-App $app }.GetNewClosure())
  [void]$sub.DropDownItems.Add('Open', $null, { Start-Process "http://localhost:$($app.Port)" }.GetNewClosure())
  [void]$menu.Items.Add($sub)
}
[void]$menu.Items.Add('-')
[void]$menu.Items.Add('Quit (stop my servers + exit)', $null, {
  Stop-All
  $icon.Visible = $false
  [System.Windows.Forms.Application]::Exit()
})
$icon.ContextMenuStrip = $menu
$icon.Visible = $true
Write-Host 'United Beats tray running. Right-click the tray icon. Quit stops only servers this tray started.'
[System.Windows.Forms.Application]::Run()
