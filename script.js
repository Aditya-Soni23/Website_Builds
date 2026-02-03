document.getElementById('waForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('userName').value;
    const service = document.getElementById('service').value;
    const details = document.getElementById('msg').value;
    
    const phone = "9154995314"; 
    
    // Formatting the WhatsApp message
    const text = `*New Inquiry for Diamond Empire*%0A%0A` +
                 `*Client Name:* ${name}%0A` +
                 `*Service:* ${service}%0A` +
                 `*Project Details:* ${details}`;
    
    const link = `https://wa.me/${phone}?text=${text}`;
    
    window.open(link, '_blank');
});