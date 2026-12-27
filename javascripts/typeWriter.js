var i = 0;
var txt = 'Hi, I’m Jonas de Bruin(2005), a Cyber Security Analyist, programmer and bass player of The Sticktails and music producer (Jonesy B) from Netherlands. I like to make desktop applications, and music!';
var speed = 4;

window.onload = () => {
  typeWriter();
}

function typeWriter() {
  if (i < txt.length) {
    document.getElementById("mainText").innerHTML += txt.charAt(i);
    i++;
    var typingSpeed = Math.floor(Math.random() * 35) + speed;
    var delay = txt[i] === ' ' ? typingSpeed * 2 : typingSpeed;
    setTimeout(typeWriter, delay);
  }
}
