@echo off
setlocal EnableExtensions DisableDelayedExpansion
set "NoDefaultCurrentDirectoryInExePath=1"
set "PYTHON_MANAGER_AUTOMATIC_INSTALL=false"
set "PYLAUNCHER_ALLOW_INSTALL="
set "PYLAUNCHER_ALWAYS_INSTALL="
set "BASE=%~dp0"
if "%BASE:~0,2%"=="\\" goto badfolder
cd /d "%BASE%" || goto badfolder
if not exist "scripts\local_voice.py" goto badfolder
if not exist "scripts\windows_voice.py" goto badfolder
if not exist "config\local-voice.windows.json" goto badfolder
py.exe -3 -I -B -c "import sys; sys.exit(sys.version_info[:2] < (3,10))" >nul 2>&1
if not errorlevel 1 goto py
python.exe -I -B -c "import sys; sys.exit(sys.version_info[:2] < (3,10))" >nul 2>&1
if errorlevel 1 goto missing
python.exe -I -B "scripts\local_voice.py" --windows
goto done

:py
py.exe -3 -I -B "scripts\local_voice.py" --windows
:done
if errorlevel 1 goto failed
exit /b 0

:missing
echo Python 3.10 or newer is required. No installation has been requested.
goto failed

:badfolder
echo Extract the entire ZIP to a writable local folder before launching.
:failed
echo See docs\local-voice.md for local setup and troubleshooting.
pause
exit /b 1
