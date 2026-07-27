const app = document.getElementById('app-container');
const navLinks = document.getElementById('nav-links');

// 1. Navigation setup
const pages = ['Home', 'Cars', 'About', 'Contact'];
pages.forEach(p => {
    const btn = document.createElement('button');
    btn.innerText = p;
    btn.onclick = () => loadPage(p);
    navLinks.appendChild(btn);
});
// Helper function
function createSection(className, html) {
    const sec = document.createElement('section');
    sec.className = className;
    sec.innerHTML = html;
    return sec;
}
// 2. Load Page
function loadPage(page) {
    app.innerHTML = '';
    window.scrollTo(0, 0);

    if (page === 'Home') {
        const s1 = createSection('hero', `
            <div class="hero-content">
                <h1>Drive Beyond <br><span>Limits</span> With Us</h1>
                <p style="color: var(--text-grey); margin: 30px 0; font-size: 1.1rem;">Luxury car rental services for your most premium travels. Start your journey today.</p>
                <button class="orange-btn" onclick="loadPage('Cars')">Explore Cars</button>
                <div style="display:flex; gap:40px; margin-top:40px;">
                    <div><h2 style="font-size:2.5rem; color:var(--primary);">350+</h2><p style="color:gray;">Luxury Cars</p></div>
                    <div><h2 style="font-size:2.5rem; color:var(--primary);">99%</h2><p style="color:gray;">Satisfaction</p></div>
                </div>
            </div>
            <div style="flex:1.2;"><img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800" style="width:100%; border-radius:20px;"></div>
        `);
        app.appendChild(s1);
    } else if (page === 'Cars') {
        const sec = createSection('grid-container', `
            <div style="padding: 80px 8%; text-align:center;">
                <h2 style="font-size: 3rem; margin-bottom:20px;">Find The <span style="color:var(--primary)">Perfect Ride</span></h2>
                <p style="color:gray; margin-bottom:50px;">Explore our world-class fleet of luxury vehicles.</p>
                <div class="car-grid"></div>
            </div>
        `);    
        const grid = sec.querySelector('.car-grid');
        const cars = [
            { name: 'Acura NSX', price: '$120', img: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600' },
            { name: 'Lexus LS', price: '$200', img: 'https://images.hgmsites.net/hug/2021-lexus-ls_100797784_h.jpg' },
            { name: 'Lamborghini Urus', price: '$450', img: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=600' },
            { name: 'Tesla Model S', price: '$180', img: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=600' },
            { name: 'Porsche 911', price: '$350', img: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600' },
            { name: 'Ferrari F8', price: '$500', img: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=600' },
            { name: 'Rolls Royce Ghost', price: '$850', img: 'https://cdn-s3.autocarindia.com/rolls-royce/ghost/AW108968.jpg?w=384&q=75' },
            { name: 'Bugatti Chiron', price: '$1200', img: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=600' },
            { name: 'BMW M4', price: '$280', img: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600' },
            { name: 'Audi R8', price: '$420', img: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=600' }
        ];
        cars.forEach(car => {
            grid.innerHTML += `
                <div class="car-card">
                    <img src="${car.img}" alt="${car.name}">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                        <h3 style="font-size:1.4rem;">${car.name}</h3>
                        <div style="color:var(--primary); font-size:0.8rem;">★★★★★</div>
                    </div>
                    <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid #222; padding-top:15px;">
                        <div>
                            <span style="color:var(--primary); font-weight:bold; font-size:1.3rem;">${car.price}</span>
                            <small style="color:gray;"> / day</small>
                        </div>
                        <button class="orange-btn" style="padding:8px 18px; font-size:0.8rem;" onclick="alert('Booking Process Started for ${car.name}')">Book Now</button>
                    </div>
                </div>`;
        });
        app.appendChild(sec);
    }  else if (page === 'About') {
        // Section 1: Main Story with Experience Badge
        const s1 = createSection('about-header', `
            <div style="display:flex; padding:100px 8%; gap:60px; align-items:center; flex-wrap:wrap;">
                <div style="flex:1; position:relative; min-width:320px;">
                    <img src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800" style="width:100%; border-radius:20px; box-shadow: 0 20px 50px rgba(0,0,0,0.5);">
                    <div style="position:absolute; top:-25px; right:-25px; background:var(--primary); color:black; padding:30px; border-radius:15px; font-weight:bold; text-align:center; box-shadow: 0 10px 30px rgba(255,140,0,0.3);">
                        <span style="font-size:2.5rem; line-height:1;">10+</span><br><small style="text-transform:uppercase; letter-spacing:1px;">Years Exp.</small>
                    </div>
                </div>
                <div style="flex:1; min-width:320px;">
                    <h4 style="color:var(--primary); text-transform:uppercase; letter-spacing:2px; margin-bottom:10px;">About Drivexy</h4>
                    <h2 style="font-size:3.5rem; line-height:1.1; margin-bottom:20px;">Keeping You Moving <span style="color:var(--primary)">Smoothly</span></h2>
                    <p style="color:var(--text-grey); font-size:1.1rem; margin-bottom:25px;">Drivexy is more than just a car rental. We provide a premium experience that starts the moment you book. From luxury sedans to powerful SUVs, our fleet is ready for your Kodaikanal journey.</p>
                    <button class="orange-btn" onclick="loadPage('Cars')">View Our Fleet</button>
                </div>
            </div>
        `);
        // Section 2: Why Choose Us (Icon Grid - As per your image)
        const s2 = createSection('about-features', `
            <div style="background:#080808; padding:80px 8%; display:grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap:30px; border-top: 1px solid #222;">
                <div style="padding:30px; border:1px solid #222; border-radius:15px; transition:0.3s;" onmouseover="this.style.borderColor='var(--primary)'" onmouseout="this.style.borderColor='#222'">
                    <div style="font-size:2rem; margin-bottom:15px;">🛡️</div>
                    <h3 style="margin-bottom:10px;">Safe & Secure</h3>
                    <p style="color:gray; font-size:0.9rem;">Every car is strictly inspected and sanitized for your safety.</p>
                </div>
                <div style="padding:30px; border:1px solid #222; border-radius:15px; transition:0.3s;" onmouseover="this.style.borderColor='var(--primary)'" onmouseout="this.style.borderColor='#222'">
                    <div style="font-size:2rem; margin-bottom:15px;">⚡</div>
                    <h3 style="margin-bottom:10px;">Quick Booking</h3>
                    <p style="color:gray; font-size:0.9rem;">Book your favorite car in less than 60 seconds with our app.</p>
                </div>
                <div style="padding:30px; border:1px solid #222; border-radius:15px; transition:0.3s;" onmouseover="this.style.borderColor='var(--primary)'" onmouseout="this.style.borderColor='#222'">
                    <div style="font-size:2rem; margin-bottom:15px;">🎧</div>
                    <h3 style="margin-bottom:10px;">24/7 Costumer Support</h3>
                    <p style="color:gray; font-size:0.9rem;">We are always here to help you, anytime, anywhere.</p>
                </div>
                <div style="padding:30px; border:1px solid #222; border-radius:15px; transition:0.3s;" onmouseover="this.style.borderColor='var(--primary)'" onmouseout="this.style.borderColor='#222'">
                    <div style="font-size:2rem; margin-bottom:15px;">💰</div>
                    <h3 style="margin-bottom:10px;">Flexible Pricing</h3>
                    <p style="color:gray; font-size:0.9rem;">Affordable luxury with no hidden charges or extra fees.</p>
                </div>
            </div>
        `);

        app.appendChild(s1);
        app.appendChild(s2);
    } else if (page === 'Contact') {
        const sec = createSection('contact-bg-section', `
            <div class="contact-content">
                <h2 style="font-size:3.5rem; margin-bottom: 20px;">Get In <span style="color:var(--primary)">Touch</span></h2>
                <p style="color:var(--text-grey); margin-bottom:40px;">Call us, and let's map out your journey together!</p>
                
                <div style="background: rgba(18, 18, 18, 0.9); padding: 50px; border-radius: 20px; max-width: 600px; margin: 0 auto; border: 1px solid #333;">
                    <form class="contact-form" onsubmit="event.preventDefault(); alert('Message Sent!')">
                        <div style="display: flex; gap: 15px; margin-bottom: 15px;">
                            <input type="text" placeholder="First Name" style="flex: 1;" required>
                            <input type="text" placeholder="Last Name" style="flex: 1;" required>
                        </div>
                        <input type="email" placeholder="Email Address" style="margin-bottom: 15px;" required>
                        <textarea rows="5" placeholder="Your Message..." style="margin-bottom: 20px;"></textarea>
                        <button class="orange-btn" style="width: 100%; padding: 15px; font-size: 1.1rem;">Send Message</button>
                    </form>
                </div>

                <div style="margin-top:50px; display: flex; justify-content: center; gap: 30px; color: var(--text-grey);">
                    <div>📍 Kodaikanal, TN</div>
                    <div>📞 +91 98765 43210</div>
                </div>
            </div>
        `);
        app.appendChild(sec);
    }
}
// 3. Footer Generation
const footer = document.querySelector('footer');
if (footer) {
    footer.innerHTML = `
        <div class="footer-grid">
            <div class="footer-col">
                <div class="logo">Drive<span>xy</span></div>
                <p style="margin-top:15px;">Luxury car rental for your best trips in Kodaikanal and beyond.</p>
            </div>
            <div class="footer-col">
                <h4>Quick Link</h4>
                <ul>
                    <li onclick="loadPage('Home')">Home</li>
                    <li onclick="loadPage('About')">About Us</li>
                    <li onclick="loadPage('Cars')">Car List</li>
                    <li onclick="loadPage('Contact')">Contact Us</li>
                </ul>
            </div>
            <div class="footer-col">
                <h4>Useful Links</h4>
                <ul>
                    <li>Privacy Policy</li>
                    <li>Terms and Condition</li>
                    <li>FAQ</li>
                </ul>
            </div>
            <div class="footer-col">
                <h4>Newsletter</h4>
                <div class="newsletter">
                    <input type="text" placeholder="Email">
                    <button>→</button>
                </div>
            </div>
        </div>
        <p style="text-align:center; margin-top:50px; color:gray; font-size:0.8rem; border-top:1px solid #222; padding-top:20px;">
            Copyright © 2026 Drivexy. All rights reserved.
        </p>
    `;
}
loadPage('Home');