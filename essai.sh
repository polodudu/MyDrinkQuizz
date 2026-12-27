adb install MyDrinkQuizz.apk
adb logcat -c
adb shell am start -W -n fr.polodudu.mydrinkquizz/.MainActivity
sleep 40
adb shell pidof fr.polodudu.mydrinkquizz && echo ESSAI_VIVANT
adb logcat -d | grep -E "FATAL|AndroidRuntime|chromium.*(ERROR|Uncaught)" | head -20
adb exec-out screencap -p > e.png
sudo apt-get install -y -qq imagemagick >/dev/null 2>&1
convert e.png -resize 360x -quality 60 e.jpg
echo DEBUT_IMG; base64 -w 3000 e.jpg; echo FIN_IMG
