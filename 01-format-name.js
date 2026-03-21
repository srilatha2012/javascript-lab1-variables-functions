function formatFullName(firstname, lastname) {
    //check for null, undefined, non string values
    if (firstname == null || typeof firstname !== "string") {
        return  'Invalid name input';
    }
    if (lastname == null || typeof lastname !== "string") {
        return 'Invalid name input';
    }
    //remove extra spaces
    let trimmedFirstName = firstname.trim();
    let trimmedLastName = lastname.trim();
    //check for empty string
    if (trimmedFirstName === "" || trimmedLastName === "") {
        return 'Invalid name input';
    }
    //Capitalize first letter 
       let formattedFirstName = 
       trimmedFirstName.charAt(0).toUpperCase() + trimmedFirstName.slice(1).toLowerCase();
       let formattedLastName = 
       trimmedLastName.charAt(0).toUpperCase() + trimmedLastName.slice(1).toLowerCase();
       return `${formattedLastName},  ${formattedFirstName} `;
    

}
let formattedFullName = formatFullName(" xyz  ", " bbc  ");
console.log(formattedFullName);