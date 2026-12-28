import { existsSync } from "node:fs";
import { join } from "node:path";

/*
  The photos of members on the homepage.

  A photo is shown only when its file is in public/images/home/members, and
  that folder is gitignored. This repository is public, so committing a photo
  publishes it, and nobody has yet confirmed that everybody in these agreed to
  be on the website. To add the ones who did, take the folder out of
  .gitignore and commit their files. To take somebody down, delete their file.

  Save a photo without its metadata. Three of the originals carried the GPS
  position they were taken at.
*/
const FOLDER = "/images/home/members";

export type Photo = { src: string; alt: string };

const WALL: [file: string, alt: string][] = [
  ["01-a-members-husky-smiling-at-the-camera.jpg", "A member's husky smiling at the camera"],
  ["02-a-member-cuddling-her-puppy-at-home.jpg", "A member cuddling her puppy at home"],
  ["03-keanu-the-poodle-in-a-birthday-hat-and-bandana.jpg", "Keanu the poodle in a birthday hat and bandana"],
  ["04-a-members-orange-cat-resting-in-the-sun.jpg", "A member's orange cat resting in the sun"],
  ["05-a-member-walking-three-dogs-on-a-trail.jpg", "A member walking three dogs on a trail"],
  ["06-bodhi-and-frankie-two-bernedoodles-cuddling.jpg", "Bodhi and Frankie, two Bernedoodles, cuddling"],
  ["07-a-member-relaxing-with-his-french-bulldog.jpg", "A member relaxing with his French Bulldog"],
  ["08-a-members-puppy-at-a-dog-friendly-cafe.jpg", "A member's puppy at a dog friendly cafe"],
  ["09-maddie-face-to-face-with-angelica-during-a-swap.jpg", "Maddie face to face with Angelica during a swap"],
  ["10-buttercream-the-husky-sitting-on-autumn-leaves.jpg", "Buttercream the husky sitting on autumn leaves"],
  ["11-a-members-spaniel-puppy-in-a-pink-sweater.jpg", "A member's spaniel puppy in a pink sweater"],
  ["12-two-dogs-peeking-through-a-doorway.jpg", "Two dogs peeking through a doorway"],
  ["13-a-member-out-walking-her-dog.jpg", "A member out walking her dog"],
  ["14-mocha-the-corgi-mix-sleeping.jpg", "Mocha the corgi mix sleeping"],
  ["15-angelica-napping-in-her-basket-with-her-toy.jpg", "Angelica napping in her basket with her toy"],
  ["16-a-member-holding-angelica-on-a-walk.jpg", "A member holding Angelica on a walk"],
  ["17-a-members-australian-shepherd-puppy.jpg", "A member's Australian Shepherd puppy"],
  ["18-a-member-petting-her-dog-at-home.jpg", "A member petting her dog at home"],
  ["19-two-member-cats-sitting-in-a-box-together.jpg", "Two member cats sitting in a box together"],
  ["20-a-members-white-dog-walking-across-the-room.jpg", "A member's white dog walking across the room"],
  ["21-kiwi-the-poodle-in-a-colorful-ruffle-collar.jpg", "Kiwi the poodle in a colorful ruffle collar"],
  ["22-two-dogs-out-on-a-walk-together.jpg", "Two dogs out on a walk together"],
  ["23-alisa-with-her-dog-frankie.jpg", "Alisa with her dog Frankie"],
  ["24-a-dogs-nose-close-up-sniffing-a-flower.jpg", "A dog's nose close up sniffing a flower"],
  ["25-angelica-splooting-on-the-bed.jpg", "Angelica splooting on the bed"],
  ["26-a-member-kissing-his-pug.jpg", "A member kissing his pug"],
  ["27-peach-the-tortie-cat-resting-on-a-chair.jpg", "Peach the tortie cat resting on a chair"],
  ["28-a-member-walking-her-dogs-down-a-path.jpg", "A member walking her dogs down a path"],
  ["29-a-members-poodle-puppy-on-a-leash.jpg", "A member's poodle puppy on a leash"],
  ["30-a-member-hugging-her-dog-by-the-ocean.jpg", "A member hugging her dog by the ocean"],
  ["31-angelica-playing-with-her-toy-on-the-rug.jpg", "Angelica playing with her toy on the rug"],
  ["32-a-members-black-yorkipoo-out-on-a-walk.jpg", "A member's black Yorkipoo out on a walk"],
  ["33-members-hiking-with-their-dogs.jpg", "Members hiking with their dogs"],
  ["34-maddie-kissing-angelica-during-her-stay.jpg", "Maddie kissing Angelica during her stay"],
  ["35-a-members-great-pyrenees-at-home.jpg", "A member's Great Pyrenees at home"],
  ["36-bodhi-and-frankie-snuggled-up-together.jpg", "Bodhi and Frankie snuggled up together"],
  ["37-a-member-walking-four-dogs-at-once.jpg", "A member walking four dogs at once"],
  ["38-two-tiny-dogs-waiting-by-the-door.jpg", "Two tiny dogs waiting by the door"],
  ["39-a-member-petting-angelica-on-a-blanket.jpg", "A member petting Angelica on a blanket"],
  ["40-a-member-at-a-cafe-with-his-shiba-inu.jpg", "A member at a cafe with his Shiba Inu"],
];

function isHere(file: string): boolean {
  return existsSync(join(process.cwd(), "public", FOLDER, file));
}

export function wallPhotos(): Photo[] {
  return WALL.filter(([file]) => isHere(file)).map(([file, alt]) => ({ src: `${FOLDER}/${file}`, alt }));
}

/** The members' hike, or the picture the site already had until that one is cleared. */
export function heroPhoto(): Photo {
  if (isHere("hike.jpg")) {
    return { src: `${FOLDER}/hike.jpg`, alt: "ThePetSwap community on a hike with their dogs overlooking the ocean" };
  }
  return { src: "/images/petswap-hero.jpg", alt: "Three people walking their dogs across a field" };
}
