/* Instructions
You are working as a software engineer for a secret agency that needs a way to
encrypt and decrypt messages. The agency communicates using character
arrays instead of plain text to ensure the messages are secure.
Tasks

Task 1: Decode the Following Reversed Messages
Use .split(''), reverse.(‘’) and .join('') to convert messages between strings and
arrays dynamically. Then log the messages.
1. Message 1: " !yako eb ll'uoy dna ,gniog peeK !sgnittes fo yteirav a ni slliks
gnidoc esu osla nac uoY !ti teg ll'uoy ,tsisrep uoy fi tub ,tsrif ta drah mees yam
gnidoC"
2. Message 2: "!ecitcarp htiw retteb teg ll‘uoy ,emit ekaT .tsrif ta drah leef lliw
gnitirw edoc tuB"
3. Message 3: "!elpoep rehto morf tnereffid on era uoy ,elbuort evah uoy fI
.lanoisseforp a ekil leef ot evah t'nod uoY"
4. Message 4: ".rettam llits yeht ,smargorp llams etirw ylno nac uoy fI .tnemom
tcefrep eht rof tiaw t'noD .yadot trats tsuJ"

Task 2: Write your own reverse messages
1. First, write your own short messages of inspiration (without reversing them).
2. Then, use .split(''), reverse.(‘’) and .join('') to convert messages between
strings and arrays dynamically so that you have a reverse output.
3. Then log the messages.
*/

// Message 1
let message1 = "!yako eb ll'uoy dna ,gniog peeK !sgnittes fo yteirav a ni slliks gnidoc esu osla nac uoY !ti teg ll'uoy ,tsisrep uoy fi tub ,tsrif ta drah mees yam gnidoC";
let decoded1 = message1.split('').reverse().join('');
console.log("Message 1:", decoded1);

// Message 2
let message2 = "!ecitcarp htiw retteb teg ll'uoy ,emit ekaT .tsrif ta drah leef lliw gnitirw edoc tuB";
let decoded2 = message2.split('').reverse().join('');
console.log("Message 2:", decoded2);

// Message 3
let message3 = "!elpoep rehto morf tnereffid on era uoy ,elbuort evah uoy fI .lanoisseforp a ekil leef ot evah t'nod uoY";
let decoded3 = message3.split('').reverse().join('');
console.log("Message 3:", decoded3);

// Message 4
let message4 = ".rettam llits yeht ,smargorp llams etirw ylno nac uoy fI .tnemom tcefrep eht rof tiaw t'noD .yadot trats tsuJ";
let decoded4 = message4.split('').reverse().join('');
console.log("Message 4:", decoded4);

// New Messages
let original1 = "Every great developer once started as a beginner!";
let original2 = "Mistakes are proof that you are trying!";
let original3 = "The only way to learn programming is by writing code!";

// Reversing Messages
let reversed1 = original1.split('').reverse().join('');
let reversed2 = original2.split('').reverse().join('');
let reversed3 = original3.split('').reverse().join('');

// Logging original and decoded
console.log("\nMy Original Messages:");
console.log("1:", original1);
console.log("2:", original2);
console.log("3:", original3);

console.log("\nMy Reversed Messages:");
console.log("1:", reversed1);
console.log("2:", reversed2);
console.log("3:", reversed3);

// Bonus: Show they can be decoded back
console.log("\nDecoding my reversed messages back:");
console.log("1:", reversed1.split('').reverse().join(''));
console.log("2:", reversed2.split('').reverse().join(''));
console.log("3:", reversed3.split('').reverse().join(''));