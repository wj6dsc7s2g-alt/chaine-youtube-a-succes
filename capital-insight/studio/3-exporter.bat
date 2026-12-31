@echo off
cd /d "%~dp0"
echo Exemples : modele-10-courbe-boursiere   alpha-volet   01-crises
set /p M=Nom a exporter : 
if "%M:~0,5%"=="alpha" (
call npx remotion render %M% "out/%M%.mov" --codec=prores --prores-profile=4444 --image-format=png --pixel-format=yuva444p10le
) else (
call npx remotion render %M% "out/%M%.mp4" --crf=18
)
pause
