 const http = require('http');


 const PORT = 3000;

 http.createServer((req, res) => {

     if (req.url === '/home') {
         res.writeHead(200, { 'Content-Type': 'text/html;' });
         res.write(`
            <!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Laundry Services Hero Section</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: Arial, Helvetica, sans-serif;
            line-height: 1;
            color: #333;
        }
        
        .navbar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding-top: 4rem;
        }
        
        .logo h2 {
            font-size: 1.4rem;
            font-weight: bold;
            margin-left: 2rem;
        }
        
        .nav-item {
            display: flex;
            list-style: none;
            gap: 1rem;
        }
        
        .nav-item a {
            color: black;
            text-decoration: none;
            padding: 1rem .5rem;
        }
        
        .navbar username {
            justify-content: right;
            font-weight: bold;
            border-radius: 12px;
        }
        
        .username a {
            font-size: 1.6rem;
            margin-right: 3rem;
            color: rgb(56, 240, 240);
            border: 2px solid rgb(192, 237, 237);
            background-color: rgb(217, 240, 240);
            text-decoration: none;
        }
        
        .left-div {
            flex-basis: 50%;
        }
        
        .left-div h1 {
            color: black;
            font-size: 4rem;
            text-align: left;
            margin-top: 6rem;
            margin-left: 5rem;
        }
        
        .left-div h2 {
            color: blue;
            font-size: 4rem;
            text-align: left;
            margin-top: 1rem;
            margin-left: 5rem;
        }
        
        .left-div p {
            color: rgb(123, 118, 118);
            margin-top: 16px;
            text-align: left;
            margin-left: 5rem;
            font-size: 1rem;
        }
        
        .cta-button {
            padding: 1rem 2rem;
            background-color: blue;
            color: white;
            text-decoration: none;
            border-radius: 6px;
            font-weight: bold;
            transition: all 0.3s ease;
            display: inline-block;
            margin-left: 5rem;
            margin-top: 2rem;
        }
        
        .cta-button:hover {
            background-color: blue;
            transform: translateY(-2px);
        }
        
        .right-div img {
            width: 450px;
            height: 450px;
            margin-top: -30rem;
            margin-left: 50rem;
            text-align: right;
            object-fit: cover;
        }
    </style>
</head>

<body>
    <nav class="navbar">
        <div class="logo">
            <h2>Logo</h2>
        </div>
        <ul class="nav-item">
            <li><a href="#home">Home</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#aboutus">About Us</a></li>
            <li><a href="#contactus">Contact Us</a></li>
        </ul>
        <div class="username">
            <a href="#usernme">Username</a>
        </div>
    </nav>
    <hero-section>
        <div class="left-div">
            <h1>Revitalize Your <br> Clothes with Expert </h1>
            <h2>Laundry Services!</h2>
            <p>
                From premium dry cleaning to swift wash and fold, we <br> deliver care and convenience. Schedule a pickup and <br> rediscover the freshness of your clothes today!
            </p>
            <a href="#services" class="cta-button">Book a service today!</a>
        </div>
        <div class="right-div">
            <img src="https://static.vecteezy.com/system/resources/previews/026/721/193/non_2x/washing-machine-and-laundry-laundry-sticker-png.png" alt="">
    </hero-section>
</body>

</html>
            `)
         return res.end();
     } else if (req.url.toLocaleLowerCase() === '/about') {
         res.writeHead(200, { 'Content-Type': 'text/html;' });
         res.write(`
            <!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>About</title>
    <style>
        ion-icon {
            font-size: 64px;
        }
    </style>
</head>

<body>

    <head>
        <nav>
            <h1 style="text-align: center;background-color: black; color: white;">About Me</h1>
            <img src="https://img.freepik.com/free-vector/teamwork-concept-landing-page_52683-20164.jpg" style="width: 25%; height: 25%; margin-left: 25vh;margin-top: 5vh; border-radius: 5px;" />
            <h2 style="margin-left: 75vh; margin-top: -40vh;">Saddam Ahmad</h2>
            <p style="margin-left: 75vh; margin-bottom: 20vh;  font-size: larger; color: aqua;">I am a student of <br> B.tech 2nd year cse studying at <br> "Uttar Pradesh Textile Technology Institute, Kanpur"</p>
            <strong style="margin-left: 60vh;">Github link:</strong>
            <a href="https://github.com/Saddam5244" style="margin-left: 1vh;">https://github.com/Saddam5244
            </a>
            <strong style="margin-left: 10vh;">Linkedin Link: </strong>
            <a href="www.linkedin.com/in/saddam-ahmad-020430323" style="margin-left: 1vh; ">www.linkedin.com/in/saddam-ahmad-020430323</a>
        </nav>
    </head>
</body>

</html>
            `)
         return res.end();
     } else if (req.url.toLocaleLowerCase() === '/contact') {
         res.writeHead(200, { 'Content-Type': 'text/html;' });
         res.write(`
            <!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Contact</title>
    <style>
        .newsletter {
            background-color: blue;
            height: 40vh;
            display: flex;
            justify-content: center;
            align-items: center;
            width: 100%;
            margin-bottom: 510px;
        }
        
        .h {
            color: white;
            margin-left: 220px;
        }
        
        .newsletter form {
            display: flex;
            gap: 10px;
            flex: 1
        }
        
        .newsletter input {
            margin-left: 60px;
            padding: 10px;
            border-radius: 5px;
            width: 30vh;
            border: 1px solid #e6eef3
        }
        
        footer {
            margin-top: -510px;
            padding: 28px 24px;
            background: rgb(249, 248, 248);
            height: 30vh;
            color: #070707
        }
        
        .logo {
            margin-top: 60px;
            margin-left: 80px;
        }
        
        .sa {
            margin-left: 75px;
        }
        
        .da {
            margin-left: 73px;
            color: rgb(189, 189, 189);
        }
        
        .mankey {
            margin-top: -140px;
            margin-left: 360px;
            font-size: x-large;
        }
        
        .link {
            margin-left: 320px;
            margin-top: 5px;
            color: rgb(189, 189, 189);
        }
        
        .col {
            color: rgb(189, 189, 189);
            text-decoration: none;
            font-size: large;
        }
        
        .mankey1 {
            margin-top: -145px;
            margin-left: 90vh;
            font-size: x-large;
        }
        
        .con {
            margin-left: 90vh;
            margin-top: 5px;
            color: rgb(189, 189, 189);
            font-size: x-large;
        }
        
        .mankey2 {
            margin-top: -90px;
            margin-left: 140vh;
            font-size: x-large;
        }
        
        .social {
            margin-top: 20px;
            margin-left: 140vh;
            font-size: x-large;
            color: rgb(192, 202, 193);
        }
        
        .ion-icon {
            background-color: rgb(219, 216, 216);
        }
        
        @media (max-width:900px) {
            .hero {
                grid-template-columns: 1fr;
                text-align: center
            }
            .hero-right {
                order: -1
            }
            .booking {
                grid-template-columns: 1fr;
                padding: 18px
            }
            .achievements-inner {
                flex-direction: column;
                gap: 10px
            }
            .navlinks {
                display: none
            }
            .menu-toggle {
                display: block
            }
        }
    </style>
</head>

<body>
    <section class="newsletter " id="contact">
        <div class="h ">
            <h1>Subscribe to our <br>newsletter.</h1>
        </div>
        <form id="newsletterForm ">
            <input id="subName" placeholder="Full name " class="t " required>
            <input id="subEmail" type="email " placeholder="Email " class="e " required>
            <button class="b " type="submit">Subscribe</button>
        </form>
    </section>

    <footer>
        <h1 class="logo ">Logo</h1>
        <div class="sa "><strong>About Us</strong></div>
        <p class="da ">Lorem Ipsum Dolor Sit Amet <br> Consectetur. Sed At Congue.</p>

        <div>
            <div class="mankey "><strong>Important Links</strong></div>
            <ul class="link ">
                <li type="none "><a href="# " class="col ">About us</a></li>
                <li type="none "><a href="# " class="col ">Contact us</a></li>
                <li type="none "><a href="# " class="col ">Privacy Policy</a></li>
                <li type="none "><a href="# " class="col ">Terms of use</a></li>
                <li type="none "><a href="# " class="col ">Refund Policy</a></li>
            </ul>
        </div>

        <div>
            <div class="mankey1 "><strong>Contact</strong></div>
            <div class="con ">mail@site.com <br> +91 91234 56780</div>

        </div>

        <div>
            <div class="mankey2 "><strong>Follow Us</strong></div>
            <div class="social ">
                <a href="#">
                    <ion-icon name="logo-instagram"></ion-icon>
                </a>
                <a href="#">
                    <ion-icon name="logo-facebook"></ion-icon>
                </a>
                <a href="#">
                    <ion-icon name="logo-twitter"></ion-icon>
                </a>
                <a href="#">
                    <ion-icon name="logo-youtube"></ion-icon>
                </a>
            </div>
        </div>
    </footer>

    <script type="module" src="https://unpkg.com/ionicons@7.1.0/dist/ionicons/ionicons.esm.js"></script>
    <script nomodule src="https://unpkg.com/ionicons@7.1.0/dist/ionicons/ionicons.js"></script>
</body>

</html>
            `)
         return res.end();
     }

     //    404 not found for any other path

     res.writeHead(404, { 'content-type': 'text/html;' });
     res.end(`<html><body><h1>404 Not Found</h1><p>The requested URL was not found on this server. </p></body></html>`)



 }).listen(PORT, () => {
     console.log(`Server is up and running - http://localhost:${PORT}`)
 })