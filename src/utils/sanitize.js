
// NOTE: sanitize it further and improve
/* 
    name has length limit of 25,
    is trimmed, 
    has no unexpected characters
*/
export function sanitizeName(value){
    return value
        .trim()
        .replace(/[<>]/g, '')
        .slice(0, 25);
}

export function sanitizeEmail(value){
    return value
        .trim()
        .toLowerCase()
        .slice(0, 50);
}