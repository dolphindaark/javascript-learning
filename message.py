import time
import pyautogui

print("You have 30 seconds to open WhatsApp and click the message box...")

time.sleep(30)

for i in range(3):
    pyautogui.write("aaja k khani ho?")
    pyautogui.press("enter")
    time.sleep(1)

print("Done!")