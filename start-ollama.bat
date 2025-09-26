@echo off
set OLLAMA_HOST=127.0.0.1:11434
set OLLAMA_ORIGINS=*
echo Starting Ollama on default port 11434 with CORS enabled...
echo CORS Origins: All origins allowed (*)
echo.
ollama serve
pause