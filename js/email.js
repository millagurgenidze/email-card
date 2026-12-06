
// 1. Ask for the email and clean it
const emailRaw = prompt('Enter your email:');

const email = emailRaw.trim().toLowerCase();

// 2. Find the @ symbol and separate the email
const atIndex = email.indexOf('@');

const login = email.slice(0, atIndex);

const domain = email.slice(atIndex + 1);

// 3. Check Gmail and create hidden email
const isGmail = domain.includes('gmail');

const hiddenEmail = `${login[0]}***@${domain}`;

// 4. Print the results
console.log(`Email: ${email}`);

console.log(`Length: ${email.length}`);

console.log(`Username: ${login}`);

console.log(`Domain: ${domain}`);

console.log(`Is Gmail: ${isGmail}`);

console.log(`Hidden email: ${hiddenEmail}`);

// 5. Show the final message
alert(`Thank you! We will send news to ${hiddenEmail}`);
