# SIKIKA pitch demo

Browser prototype for the SIKIKA pitch: a deaf patient holds a hand sign, the laptop camera reads it on-device, and the clinic screen shows and speaks a short message. A doctor can type a reply.

This is a **demo only**. It recognizes a few hand shapes. It is **not** full sign-language translation and **not** for clinical use.

## Working signs

Hold each shape steady for about one second, palm facing the camera.

| Sign | How to make it | Kiswahili | English |
| --- | --- | --- | --- |
| Help / Msaada | Open palm: four fingers and thumb stretched out | Nahitaji msaada. | I need help. |
| Pain / Maumivu | Closed fist, curled fingers facing the camera | Nina maumivu. | I am in pain. |
| Emergency / Dharura | Index finger only, pointing up | Dharura. Mgonjwa anahitaji msaada wa haraka. | Emergency. The patient needs help now. |

The emergency sign shows an on-screen alert. It does **not** place a call.

On-screen diagrams and a short demo script are part of the app.

## Run locally

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:5173`. Allow the camera. Use Chrome or Edge on a laptop.

```bash
npm test
npm run build
npm run preview
```

Camera frames stay in the browser. Hand landmarks come from MediaPipe Hands on the device. Speech uses the browser Web Speech API. Kiswahili voice depends on voices installed on the machine.

## Honest limits

- Limited gesture set, not Tanzanian Sign Language translation
- Needs a real webcam for the live pitch path
- Not clinically validated
