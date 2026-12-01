# United Beats Control Center

Single-page dashboard for every United Beats subproject, ordered by value (services/platform, then games, then company/docs), with plain-language descriptions and hover tooltips on anything that needs explaining. Status dots poll each project's local server every 5s.

- Open: `dashboard\index.html` in a browser (double-click works).
- Tray: `powershell -ExecutionPolicy Bypass -File dashboard\tray.ps1` puts a **United Beats** icon in the Windows tray - right-click to Open Dashboard, Start All / Stop All, start/stop/open each server, or **Quit** (stops only the servers that tray started, then exits). Servers always start at BelowNormal priority with watchable file logs in TEMP\ub_logs. `-ListOnly` prints the app/menu map without showing an icon.

Ports: AngelAgent 4173, MasterBeat 4174, HyperBeat 4175, DANCE 4176, HyperNexus kernel 7778.
