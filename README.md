# SIKIKA clinic communication desk

Competition web app for the SIKIKA pitch. A deaf patient holds a clinic hand sign, the laptop camera reads it on-device, and the consultation screen shows and speaks a short message. A doctor can type a reply.

The web app has four screens:

1. **Home** — what SIKIKA does and the four steps for the demo.
2. **Consultation** — patient camera, spoken message, doctor reply, and the 11-sign guide.
3. **Dashboard** — this browser session only: recognizer, camera, language, signs used, and the conversation.
4. **Instructions** — how to hold each sign, plus the privacy note and limits.

Open `http://127.0.0.1:5173`, choose **Consultation**, start the camera, and hold one sign for about one second.

This is a **demo only**. It recognizes 11 holdable hand shapes. It is **not** full Tanzanian Sign Language or Kenyan Sign Language translation and **not** for clinical use.

Kenya already has **assistALL** from Signs Media Kenya, which connects deaf patients with live Kenyan Sign Language interpreters by video. SIKIKA is a different prototype: on-device camera recognition, no interpreter call.

## Working signs

Hold each shape steady for about one second, facing the camera.

| Sign | How to make it | Kiswahili | English |
| --- | --- | --- | --- |
| Help / Msaada | Open palm, thumb out | Nahitaji msaada. | I need help. |
| Pain / Maumivu | Closed fist | Nina maumivu. | I am in pain. |
| Water / Maji | Three fingers up | Nahitaji maji. | I need water. |
| Medicine / Dawa | Thumb and index pinch | Nahitaji dawa. | I need medicine. |
| Doctor / Daktari | Index and middle together | Nahitaji daktari. | I need a doctor. |
| Wait / Subiri | Index and middle apart | Tafadhali subiri. | Please wait. |
| Yes / Ndiyo | Thumbs up | Ndiyo. | Yes. |
| No / Hapana | Thumbs down | Hapana. | No. |
| Thank you / Asante | Four fingers up, thumb tucked | Asante. | Thank you. |
| Okay / Sawa | OK circle, other fingers up | Sawa, nimeelewa. | Okay, I understand. |
| Emergency / Dharura | Both open palms raised | Dharura. Mgonjwa anahitaji msaada wa haraka. | Emergency. The patient needs help now. |

The emergency sign shows an on-screen alert. It does **not** place a call. A single pointing finger is not used.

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

- Limited demo gesture set, not certified sign-language translation
- Needs a real webcam for the live pitch path
- Not clinically validated
