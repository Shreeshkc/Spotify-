 // Wait for the DOM to be fully loaded before executing JavaScript
        document.addEventListener('DOMContentLoaded', function() {
            // Get references to the elements we'll be working with
            const loginBtn = document.querySelector('.loginbtn');
            const loginCard = document.getElementById('loginCard');
            const overlay = document.getElementById('overlay');
            const closeBtn = document.getElementById('closeBtn');
            const loginForm = document.getElementById('loginForm');
            
            // Add click event listener to the login button
            loginBtn.addEventListener('click', function() {
                // Show the overlay and login card when login button is clicked
                overlay.style.display = 'block';
                loginCard.style.display = 'block';
            });
            
            // Add click event listener to the close button
            closeBtn.addEventListener('click', function() {
                // Hide the overlay and login card when close button is clicked
                overlay.style.display = 'none';
                loginCard.style.display = 'none';
            });
            
            // Add click event listener to the overlay
            overlay.addEventListener('click', function() {
                // Hide the overlay and login card when clicking outside the card
                overlay.style.display = 'none';
                loginCard.style.display = 'none';
            });
            
            // Add submit event listener to the form
            loginForm.addEventListener('submit', function(e) {
                // Prevent the default form submission behavior
                e.preventDefault();
                
                // Here you would typically handle the login logic
                // For this example, we'll just close the card and log to console
                console.log('Login form submitted');
                overlay.style.display = 'none';
                loginCard.style.display = 'none';
                
                // In a real application, you would:
                // 1. Get the email and password values
                // 2. Validate them
                // 3. Send them to your server for authentication
                // 4. Handle the response (success or error)
            });
        });
 