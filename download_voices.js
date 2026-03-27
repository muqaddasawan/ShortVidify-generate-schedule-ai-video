const fs = require('fs');
const https = require('https');
const path = require('path');

const voices = [
  { id: "v1", name: "Adam", gender: "Male", lang: "en-us", text: "Hi, I am Adam, an American male voice." },
  { id: "v2", name: "Rachel", gender: "Female", lang: "en-gb", text: "Hello, my name is Rachel. I have a British accent." },
  { id: "v3", name: "Antoni", gender: "Male", lang: "en-au", text: "G'day, I'm Antoni, an Australian voice." },
  { id: "v4", name: "Elli", gender: "Female", lang: "en-in", text: "Hi, I am Elli, an Indian English voice." },
  { id: "v5", name: "Josh", gender: "Male", lang: "en-ie", text: "Hey, I'm Josh. Nice to meet you." },
  { id: "v6", name: "Arnold", gender: "Male", lang: "de", text: "Hallo, ich bin Arnold." },
  { id: "v7", name: "Bella", gender: "Female", lang: "it", text: "Ciao, sono Bella." },
  { id: "v8", name: "Domi", gender: "Female", lang: "es", text: "Hola, me llamo Domi." },
  { id: "v9", name: "Sam", gender: "Male", lang: "en-za", text: "Hello there, I am Sam." }
];

const dir = "d:\\NodeJs\\Projects\\shortvidify\\public\\voices";

async function download() {
  for (const v of voices) {
    const url = `https://translate.googleapis.com/translate_tts?client=gtx&ie=UTF-8&tl=${v.lang}&q=${encodeURIComponent(v.text)}`;
    const dest = path.join(dir, `${v.name.toLowerCase()}.mp3`);
    
    await new Promise((resolve) => {
      https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
        if (res.statusCode !== 200) {
          console.error(`Failed to download ${v.name}, status: ${res.statusCode}`);
          resolve(); return;
        }
        const file = fs.createWriteStream(dest);
        res.pipe(file);
        file.on('finish', () => {
          file.close();
          console.log(`Downloaded ${v.name}.mp3`);
          resolve();
        });
      }).on('error', (err) => {
        console.error(`Error downloading ${v.name}: ${err.message}`);
        resolve();
      });
    });
  }
}

download();
