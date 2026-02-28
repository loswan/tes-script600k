//Update 13-2-2026
require("./Castorice")
const fs = require('fs')
const { version } = require("./package.json")
//~~~~~~~~~SETTING BOT~~~~~~~~~~//

// Bebas Ubah
global.owner = "6285166615736"
global.nobot = "6285166615736"
global.namaowner = "MamzStr"
global.namaBot = "Castorice - MD"
global.title = "Castorice x Mamz"
global.thumnail2 = "https://cdn.yupra.my.id/yp/3wpe75g6.jpg"
// Jangan Di ubah
global.creator = `${owner}@s.whatsapp.net` 
global.foother = `© ${namaBot}`
global.versi = "New"
global.nama = namaBot 
global.namach = nama 
global.namafile = foother 
global.author = namaowner

// Bebas Ubah
// True = on || False = Off 
global.status = true
global.owneroff = true
global.autoread = true
global.autotyping = true
global.Antilinkgc = true
global.Antilinkch = true
global.antispam = true
global.onlygc = false

// Set Payment
global.qris = "https://cdn.yupra.my.id/yp/hqfrjsru.jpg"
global.dana = "pake qr "
global.gopay = "pake qr"

// ===={ Set Link }
global.ch = 'https://whatsapp.com/channel/0029VbBCjkzEKyZM1KnmPr3j'
global.idch = '120363424167094099@newsletter'
global.linkgc = ''
global.yt = 'https://youtube.com/@guehmamz'
global.nekorin = "https://api.nekorinn.my.id"
global.idgc = "@g.us"
// set prefix
global.setprefix = ".", "/", "#"

// User Sosmed
global.tt = "@guehmamz"
global.yt = "@guehmamz"
global.ig = "@guehmamz"

// Setting Api cVPS
global.doToken = "APIKEY"
global.linodeToken = "APIKEY"

// Settings Api Panel Pterodactyl
global.egg = "15" // Egg ID
global.nestid = "5" // nest ID
global.loc = "1" // Location ID
global.domain = "https://"
global.apikey = "ptla" //ptla
global.capikey = "ptlc" //ptlc

// [ THEME URL & URL ] ========//
global.thumbnail = 'https://cdn.yupra.my.id/yp/3wpe75g6.jpg'

// Settings reply ~~~~~~~~~//
global.mess = {
    owner: "Khusus owner",
    prem: "Khusus premium",
    group: "Khusus di Group Chat",
    admin: "Khusus Admin",
    botadmin: "Bot Harus Jadi Admin",
    private: "Khusus di Private Chat",
    done: "Sukses"
}

global.packname = nama
global.author = namaBot

//
global.gamewaktu = 60 // Game waktu
global.suit = {};
global.tictactoe = {};
global.petakbom = {};
global.kuis = {};
global.siapakahaku = {};
global.asahotak = {};
global.susunkata = {};
global.caklontong = {};
global.family100 = {};
global.tebaklirik = {};
global.tebaklagu = {};
global.tebakgambar2 = {};
global.tebakkimia = {};
global.tebakkata = {};
global.tebakkalimat = {};
global.tebakbendera = {};
global.tebakanime = {};
global.kuismath = {};

//~~~~~~~~~~~ DIEMIN ~~~~~~~~~~//

let file = require.resolve(__filename)
require('fs').watchFile(file, () => {
  require('fs').unwatchFile(file)
  console.log('\x1b[0;32m'+__filename+' \x1b[1;32mupdated!\x1b[0m')
  delete require.cache[file]
  require(file)
})
