export const generateID = () => {
    const timestamp = Date.now().toString().slice(-6); 
    const random = Math.floor(Math.random() * 100000); 
    return parseInt(timestamp + random.toString().padStart(5, '0'));
}
  
