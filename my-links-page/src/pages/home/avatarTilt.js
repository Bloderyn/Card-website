import { prefersReducedMotion } from "../../shared/particles.js";

// Used as a ref callback: the avatar is remounted each time Home is reopened.
export function attachAvatarTilt(avatar) {
  if (!avatar || prefersReducedMotion()) return undefined;

  function tiltAvatar(event) {
    const { left, top, width, height } = avatar.getBoundingClientRect();
    const x = (event.clientX - left) / width - 0.5;
    const y = (event.clientY - top) / height - 0.5;

    avatar.style.transition = "none";
    avatar.style.transform = `perspective(500px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) scale(1.02)`;
  }

  function resetAvatar() {
    avatar.style.transition = "transform 0.4s cubic-bezier(0.2, 0, 0.2, 1)";
    avatar.getBoundingClientRect();
    avatar.style.transform = "";
  }

  avatar.addEventListener("mousemove", tiltAvatar);
  avatar.addEventListener("mouseleave", resetAvatar);

  return () => {
    avatar.removeEventListener("mousemove", tiltAvatar);
    avatar.removeEventListener("mouseleave", resetAvatar);
  };
}
