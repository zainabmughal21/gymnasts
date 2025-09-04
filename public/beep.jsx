const playBeep = () => {
  document.getElementById("beep-sound").play();
};

<FaBell
  className="size-6 text-white cursor-pointer group-hover:animate-bell"
  onMouseEnter={playBeep}
/>
