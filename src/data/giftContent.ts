/**
 * giftContent.ts
 *
 * Edit all personal text, names, and settings here.
 * This is the only file you need to change to personalise the website.
 */

import type { GiftContent } from '../types/memory'

export const giftContent: GiftContent = {
  recipientName: 'Menyim',

  senderName: 'Xevorine',

  openingTitle: 'Satu pesan terakhir untukmu',

  openingSubtitle: 'Klik untuk membuka 🌸',

  salutation: 'hey lintang myra siva, or usually called menyim, or the one i used to call sayang',

  personalMessage: `first, i want to say i'm sorry for falling short so many times, for the lack of effort, for all my mistakes, and i'm really sorry for crossing your boundaries way too far. i genuinely regret it and i'm truly sorry.

thank you for being my friend, and thank you for keeping me company during my early days in jakarta. because of you, i got to know jakarta better—where to hang out and all the good spots. thank you too for loving me that deeply, i'm really grateful i got to date you even if it didn't even last 2 months haha

honestly, i'm still a bit confused and don't fully understand why we broke up. if you're free and don't mind, could you let me know what really happened so i can understand and stop guessing on my own?

also, i don't know what you want moving forward—whether you still want to be regular friends or need some space first. whatever works best for you, i'll follow your lead.

no pressure to reply right away, take your time. hope you're doing well.

just so you know, i still love you—unless your heart is already with someone else.`,

  closing: 'Take care,',

  finalMessage: 'Terima kasih sudah pernah menjadi bagian dari cerita ini. Semoga langkahmu selalu baik.',

  albumUrl: 'https://drive.google.com/drive/folders/1iMkImsCALu-9Yzzs3cjZCKkt3joTe6q9?usp=sharing',
  showAlbumButton: false,

  // Set to true once you've placed a file at public/audio/background-music.mp3
  audioEnabled: false,

  audioSrc: '/audio/background-music.mp3',
}
