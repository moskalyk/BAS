const enc = new TextEncoder()
const dec = new TextDecoder()

function decrypt(msg, freqs, scalar = 1, version, timeout=1000) {
    let msgArr = []
    
    let g = 0;
    let f = 0;

    while(g<timeout){

        for(let w = 0; w < freqs.length; w++){
            for(let i = 0; i < scalar*freqs[w].length; i++){
                if(i%freqs.length){
                    for(let j = 0; j < scalar*freqs[i%freqs.length][i] || version != 1 && j < scalar*freqs[i%freqs.length][i].charCodeAt(0); j++){
                        f++
                    }
                } else {
                    for(let j = 0; j < scalar*freqs[w].length; j++){
                        f++
                    }
                }
            }
        }
        g++
        msgArr.push(msg[f++])
    }

    return dec.decode(new Uint8Array(msgArr)).replaceAll(String.fromCharCode(0), "")
}

function encrypt(msg, freqs, scalar = 1, version) {
    let encrypted = []
    const rawEnc = enc.encode(msg)
    
    for(let k = 0; k < rawEnc.length; k++){ // size of message
        let flip = false
        for(let w = 0; w < freqs.length; w++){ // length of passwords

            if(typeof freqs[w] == 'number' && flip == false) {
                flip = true
            } 

            for(let i = 0; (typeof freqs[w] == 'number' ? i < scalar * freqs[w] : i < scalar*freqs[w].length) ; i++){ // size of password*2
                if(i%freqs.length){
                    for(let j = 0; j < scalar*freqs[i%freqs.length][i] || version != 1 && j < scalar*freqs[i%freqs.length][i].charCodeAt(0); j++){
                            encrypted.push(Math.floor(Math.random()*128))
                    }
                }else {
                    for(let j = 0; j < scalar*freqs[w].length || j < (scalar * freqs[w]); j++){
                            if(flip) encrypted.push(0)
                            else encrypted.push(Math.floor(Math.random()*128))
                    }
                }
            }
            flip = false
        }
        encrypted.push(rawEnc[k])
    }
    
    return encrypted
}

const memUsage = () => {
    for (const [key,value] of Object.entries(process.memoryUsage())){
        console.log(`Memory usage by ${key}, ${value/1000000}MB `)
    }
}

var lib = {
    encrypt: encrypt,
    decrypt: decrypt
}

class Bas {
  constructor() {
  }
}

Bas = Object.assign(Bas.prototype, lib);

module.exports = {
    memUsage,
    encrypt,
    decrypt,
    Bas
}
