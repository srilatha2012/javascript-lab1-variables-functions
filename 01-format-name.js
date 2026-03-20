function formatFullName(firstname, lastname) {
    let trimmedFirstName = firstname.trim();
    let trimmedLastName = lastname.trim();
    if (trimmedFirstName === "" || trimmedLastName === "") {
        return 'invalid name input';
    } else {
        let first = trimmedFirstName.charAt(0).toUpperCase() + trimmedFirstName.slice(1);
        let last = trimmedLastName.charAt(0).toUpperCase() + trimmedLastName.slice(1);
        return `${first} ${last} `;
    }

}
let formattedFullName = formatFullName(" sriilatha  ", " puppala  ");
console.log(formattedFullName);