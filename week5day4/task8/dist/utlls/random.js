export function getRandomKey(user) {
    const key = Object.keys(user);
    return key[Math.floor(Math.random() * key.length)];
}
