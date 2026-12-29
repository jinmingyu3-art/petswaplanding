import { existsSync } from "node:fs";
import { join } from "node:path";

/*
  The photos of members on the homepage.

  A photo is shown only when its file is in public/images/home/members, and
  that folder is gitignored. This repository is public, so committing a photo
  publishes it, and nobody has yet confirmed that everybody in these agreed to
  be on the website. To add the ones who did, take the folder out of
  .gitignore and commit their files. To take somebody down, delete their file.

  This list is public too, so a description never names a member.

  Save a photo without its metadata. Three of the originals carried the GPS
  position they were taken at.
*/
const FOLDER = "/images/home/members";

export type Photo = { src: string; alt: string };

const WALL: [file: string, alt: string][] = [
  ["01-a-members-husky-smiling-at-the-camera.jpg", "A member's husky smiling at the camera"],
  ["02-a-member-cuddling-her-puppy-at-home.jpg", "A member cuddling her puppy at home"],
  ["03-a-member-holding-her-brown-poodle-on-a-city-street.jpg", "A member holding her brown poodle on a city street"],
  ["04-a-members-orange-cat-resting-in-the-sun.jpg", "A member's orange cat resting in the sun"],
  ["05-keanu-the-poodle-in-a-blue-bandana-and-birthday-hat.jpg", "Keanu the poodle in a blue bandana and birthday hat"],
  ["06-bodhi-and-frankie-two-bernedoodles-cuddling.jpg", "Bodhi and Frankie, two Bernedoodles, cuddling"],
  ["07-a-member-holding-her-husky-in-a-red-santa-outfit-in-front-of-a-christmas-tree.jpg", "A member holding her husky in a red Santa outfit in front of a Christmas tree"],
  ["08-angelica-julias-french-bulldog-sitting-on-the-couch.jpg", "Angelica, Julia's French Bulldog, sitting on the couch"],
  ["09-a-member-cuddling-her-brown-poodle.jpg", "A member cuddling her brown poodle"],
  ["10-a-member-cuddling-her-bernedoodle-frankie.jpg", "A member cuddling her Bernedoodle Frankie"],
  ["11-a-member-outdoors-holding-his-black-long-haired-dog.jpg", "A member outdoors holding his black long haired dog"],
  ["12-a-member-holding-her-black-pekingese-on-a-rooftop.jpg", "A member holding her black Pekingese on a rooftop"],
  ["13-jingles-a-tan-dog-smiling-at-the-camera.jpg", "Jingles, a tan dog, smiling at the camera"],
  ["14-antonia-a-toy-poodle-wearing-a-purple-cape.jpg", "Antonia, a toy poodle, wearing a purple cape"],
  ["15-a-boston-terrier-in-a-black-hoodie.jpg", "A Boston Terrier in a black hoodie"],
  ["16-frijol-a-small-dog-lying-upside-down-with-his-face-to-the-camera.jpg", "Frijol, a small dog, lying upside down with his face to the camera"],
  ["17-members-on-the-community-hike-with-angelica-and-a-husky.jpg", "Members on the community hike with Angelica and a husky"],
  ["18-a-white-cat-lying-down-face-to-the-camera.jpg", "A white cat lying down, face to the camera"],
  ["19-mitch-a-gray-poodle-standing-by-a-stream.jpg", "Mitch, a gray poodle, standing by a stream"],
  ["20-a-black-dog-lying-on-green-grass-in-a-park.jpg", "A black dog lying on green grass in a park"],
  ["21-kiwi-the-poodle-in-a-colorful-ruffle-collar.jpg", "Kiwi the poodle in a colorful ruffle collar"],
  ["22-two-doodles-standing-together-looking-at-the-camera.jpg", "Two doodles standing together looking at the camera"],
  ["23-laika-a-brown-cocker-spaniel-in-a-park-wearing-a-bandana.jpg", "Laika, a brown Cocker Spaniel, in a park wearing a bandana"],
  ["24-a-jack-russell-terrier-looking-up-at-the-camera.jpg", "A Jack Russell Terrier looking up at the camera"],
  ["25-a-cream-goldendoodle-wearing-a-green-bandana.jpg", "A cream Goldendoodle wearing a green bandana"],
  ["26-a-chocolate-labrador-looking-at-the-camera.jpg", "A chocolate Labrador looking at the camera"],
  ["27-members-hiking-with-their-dogs.jpg", "Members hiking with their dogs"],
  ["28-two-huskies-sitting-on-stairs.jpg", "Two huskies sitting on stairs"],
  ["29-a-members-great-pyrenees-at-home.jpg", "A member's Great Pyrenees at home"],
  ["30-a-member-in-a-selfie-with-her-black-and-white-dog-nala.jpg", "A member in a selfie with her black and white dog Nala"],
  ["31-a-member-holding-her-chihuahua-peanut.jpg", "A member holding her Chihuahua Peanut"],
  ["32-a-black-dog-lying-on-grass-in-a-park.jpg", "A black dog lying on grass in a park"],
  ["33-a-woman-holding-her-small-black-dog-studio-portrait.jpg", "A woman holding her small black dog, studio portrait"],
  ["34-a-close-up-of-a-husky-with-blue-eyes-and-tongue-out.jpg", "A close up of a husky with blue eyes and tongue out"],
  ["35-a-white-fluffy-dog-standing-at-a-glass-door.jpg", "A white fluffy dog standing at a glass door"],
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
