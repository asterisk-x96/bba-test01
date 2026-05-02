const powerUp = 'mushroom'

if (powerUp == 'mushroom') {
  effect = 'Mario becomes Super!';
} else if (powerUp == 'flower') {
  effect = 'Mario can shoot fireballs!';
} else if (powerUp == 'star') {
  effect = 'Mario is invicible';
} else if (powerUp == null) {
  effect = 'Mario is normal!';
} else {
  effect = 'Unknown power-up!';
}

console.log(effect)