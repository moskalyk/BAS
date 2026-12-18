// [first @ A, second, third, fourth] -> sig and array of lengths (hints) (prune)
// length [second @ B, 6, fourth @ d] -> partial match -> repurpose replace with custom function

// connected users
const enc = new TextEncoder()
const dec = new TextDecoder()

function decrypt(msg, freqs, scalar = 1, timeout=1000) {
    let msgArr = []
    
    let g = 0;
    let f = 0;

    while(g<timeout){

        for(let w = 0; w < freqs.length; w++){
            for(let i = 0; i < scalar*freqs[w].length; i++){
                // if(i%freqs.length){
                //     for(let j = 0; j < scalar*freqs[i%freqs.length][i]; j++){
                //         f++
                //     }
                // } else {
                    for(let j = 0; j < scalar*freqs[w].length; j++){
                        f++
                    }
                // }
            }
        }
        g++
        msgArr.push(msg[f++])
    }

    return dec.decode(new Uint8Array(msgArr)).replaceAll(String.fromCharCode(0), "")
}


function encrypt(msg, freqs, scalar = 1) {
    let encrypted = []
    const rawEnc = enc.encode(msg)
    
    for(let k = 0; k < rawEnc.length; k++){ // size of message
        let flip = false
        for(let w = 0; w < freqs.length; w++){ // length of passwords

            if(typeof freqs[w] == 'number' && flip == false) {
                flip = true
            } 

            for(let i = 0; (typeof freqs[w] == 'number' ? i < scalar * freqs[w] : i < scalar*freqs[w].length) ; i++){ // size of password*2
                    for(let j = 0; j < scalar*freqs[w].length || j < (scalar * freqs[w]); j++){
                            if(flip) encrypted.push(0)
                            else encrypted.push(Math.floor(Math.random()*128))
                    }
            }
            flip = false
        }
        encrypted.push(rawEnc[k])
    }
    
    return encrypted
}

const memPassFuncRev = (_) => {
  return [_[0].split("").reverse().join(""), _[1]]
}

const msg = 'test11'

const one = encrypt('test11', ['nero', 'mosk'])
const two = encrypt('test11', [4, 'mosk'])


console.log(one.length)
console.log(two.length)

let count = 0

for(let i = 0; i < one.length; i++) {
    if(one[i] == two[i]){
        count ++
    }
}

console.log(count)

if(count >= msg.length){
    const three = encrypt('test11', [memPassFuncRev(['nero'])[0], 'mosk'])
    console.log('new pass')
    console.log(three.length)
    const decThree = decrypt(three, [memPassFuncRev(['nero'])[0], 'mosk'])
    console.log(decThree  ==  msg) // true
} else {
    console.log('do not align')
}


