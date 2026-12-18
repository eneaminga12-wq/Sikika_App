# SIKIKA

**Kila Ishara Ina Sauti** · Every Sign Has a Voice.

Competition prototype of a healthcare communication assistant for deaf and speech-impaired patients. A patient can hold a healthcare hand sign in front of the camera, read the message, hear it spoken, and share it with a healthcare professional.

This is a prototype. It is not a diagnostic tool, not certified sign-language translation, and not for clinical use. It does not claim hospital deployments, user numbers, awards, or accuracy results.

## Run locally

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:5173`. Use Chrome or Edge on a laptop for the camera demo.

```bash
npm test
npm run build
npm run preview
```

The browser demo works without a backend. If you later connect a FastAPI service, set `VITE_API_BASE` to that origin. The client is ready for:

- `POST /api/auth/login`
- `POST /api/translate`
- `GET /api/conversations`
- `POST /api/conversations`
- `GET /api/patient/profile`

A translation response such as `{"recognized_text":"Hello Doctor","confidence":0.92,"status":"success"}` is shown only when that service returns it. Until then, confidence is not displayed. Hand positions stay on this device. A connected recognition service receives only the sign already read on this device.

## Accounts

Open the app and create an account, then sign in with that email and password. Choose Patient or Healthcare professional during registration. Accounts stay in this browser.

## How to use

1. Open the login page and register, or sign in if you already have an account.
2. After a patient signs in, open the overview.
3. Open **AI Translator** and choose **Start Camera**. Allow the camera.
4. Hold one healthcare sign for about one second. The message appears and can be spoken.
5. Confirm the message to save it in this browser.
6. Sign out, then sign in as the healthcare professional. The first healthcare professional account in this browser can open the incoming message, type a reply, speak it, and confirm it. A later healthcare professional account waits until an approved account approves it.
7. Search and filter **My Conversations** or **Communication history**.

Sample messages and manual typing are separate from the camera. A sample is labelled **Sample message, not from the camera**.

## Working camera signs

Hold each shape steady, facing the camera. These signs are read on the device with MediaPipe hand landmarks. Camera frames are not sent to a server.

| Sign | How to make it | Kiswahili | English |
| --- | --- | --- | --- |
| Help | Open palm, thumb out | Nahitaji msaada. | I need help. |
| Pain | Closed fist | Nina maumivu. | I am in pain. |
| Water | Three fingers up | Nahitaji maji. | I need water. |
| Medicine | Thumb and index pinch | Nahitaji dawa. | I need medicine. |
| Doctor | Index and middle together | Nahitaji daktari. | I need a doctor. |
| Wait | Index and middle apart | Tafadhali subiri. | Please wait. |
| Yes | Thumbs up | Ndiyo. | Yes. |
| No | Thumbs down | Hapana. | No. |
| Thank you | Four fingers up, thumb tucked | Asante. | Thank you. |
| Okay | OK circle, other fingers up | Sawa, nimeelewa. | Okay, I understand. |
| Emergency | Both open palms raised | Dharura. Mgonjwa anahitaji msaada wa haraka. | Emergency. The patient needs help now. |

The emergency sign shows an on-screen alert. It does not place a call. A single pointing finger is not a working sign.

## What is demonstration-only

- Accounts, profiles, and conversation history stored in this browser
- Sample translations on the translator page
- Manual typed messages
- Clinician replies stored in this browser
- Forgot-password form, which does not send email
- FastAPI endpoints, which are prepared in the client and unused unless `VITE_API_BASE` is set

Kenya already has assistALL from Signs Media Kenya, a live Kenyan Sign Language interpreter video service. SIKIKA is a different prototype: on-device camera recognition of a small healthcare gesture set.

## Honest limits

- Limited demo gesture set, not full Tanzanian or Kenyan Sign Language
- Live recognition needs a real webcam
- No trained sign-language model is connected, so no confidence score is shown
- Kiswahili speech depends on voices installed on the machine
- Not clinically validated
