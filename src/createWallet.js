const bip32 = require('bip32')
const bip39 = require('bip39')
const bitcoin = require('bitcoinjs-lib')

console.log(bitcoin);

//Definir a rede

//const network = bitcoin.networks.bitcoin; // Rede principal do Bitcoin
const network = bitcoin.networks.testnet;


//Carterias  HD 
const path = `m/49'/1'/0'/0`; // a posição do 1 representa a rede de teste (testnet)

//Criando o mnemonic para a seed ( palavra de senha )
let mnemonic = bip39.generateMnemonic();
const seed = bip39.mnemonicToSeedSync(mnemonic);

//Criando a raiz da carteira HD
let root = bip32.fromSeed(seed, network);


//criando uma conta 
let account = root.derivePath(path);
let node = account.derive(0).derive(0);

let btcAddress = bitcoin.payments.p2pkh({
    pubkey: node.publicKey,
    network: network,
}).address


console.log("Carteira Gerada");
console.log("Endereço :", btcAddress);
console.log("Chave Privada: ", node.toWIF());

console.log("Seed", mnemonic);

