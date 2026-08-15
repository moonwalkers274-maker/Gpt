# Cash Rewards — real Android/iPhone UI

This is an Expo React Native app that recreates the supplied flow as functional UI instead of screenshots.

## Functional flow

- Invite screen: **Accept Invite** opens the rewards screen.
- Rewards screen: vertically scrollable reward grid with $5–$1,000 options.
- Selecting any reward opens **Claim Your Reward**.
- Claim screen calculates the invite/token cost and shows the projected balances.
- **Accept & Continue** starts an animated redemption process.
- Redemption updates the balances in app state.
- Success screen confirms the purchase and can restart the flow.
- Back buttons work between the main screens.

## Run on Android/iPhone

1. Install Node.js and Expo Go on your phone.
2. In this folder run:
   `npm install`
3. Run:
   `npx expo start`
4. Scan the QR code with Expo Go.

For a native production build, use EAS:
`npx eas build --platform android`
or
`npx eas build --platform ios`

The reward/account data is currently local app state. A real production app should replace this with a secure backend, authentication, transaction validation, and server-side balance updates.
