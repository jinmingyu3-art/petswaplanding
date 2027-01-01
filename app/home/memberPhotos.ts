import { existsSync } from "node:fs";
import { join } from "node:path";

/*
  The photos of members on the homepage.

  A photo is shown only when its file is in public/images/home/members, and
  that folder is gitignored. This repository is public, so committing a photo
  publishes it, and it stays in the history after it is deleted. Julia confirmed
  on 29 December that the owners of these agreed to be on the website. To show
  them, take the folder out of .gitignore and commit the files. To take
  somebody down, delete their file.

  This list is public too, so a description never names a member.

  Save a photo without its metadata. Three of the originals carried the GPS
  position they were taken at.
*/
const FOLDER = "/images/home/members";

export type Photo = { src: string; alt: string; position?: string };

const WALL: [file: string, alt: string, position?: string][] = [
  ["01-husky-in-the-car.jpg", "A member with her white husky in the car"],
  ["02-black-pekingese-on-a-rooftop.jpg", "A member holding her black Pekingese on a rooftop"],
  ["03-angelica-on-the-couch.jpg", "Angelica, Julia's French Bulldog, sitting on the couch"],
  ["04-toy-poodle-in-a-purple-cape.jpg", "A toy poodle wearing a purple cape"],
  ["05-white-dog-at-a-glass-door.jpg", "A white dog standing at a glass door"],
  ["06-two-members-with-their-dog.jpg", "Two members cuddling their dog", "50% 30%"],
  ["07-husky-on-the-grass.jpg", "A black and white husky sitting on the grass"],
  ["08-selfie-with-a-bernedoodle.jpg", "A member taking a selfie with her Bernedoodle"],
  ["09-brown-poodle-on-a-city-street.jpg", "A member holding her brown poodle on a city street"],
  ["10-big-white-dog-outdoors.jpg", "A member laughing with her big white dog"],
  ["11-member-with-her-cat.jpg", "A member holding her cat"],
  ["12-pomsky-in-a-santa-outfit.jpg", "A member holding her Pomsky in a red Santa outfit"],
  ["13-small-black-dog-portrait.jpg", "A member holding her small black dog"],
  ["14-playing-with-a-husky-at-home.jpg", "A member playing with her white husky at home"],
  ["15-on-a-bench-by-the-ocean.jpg", "A member with her dog on a bench by the ocean"],
  ["16-goldendoodle-in-a-green-bandana.jpg", "A cream Goldendoodle wearing a green bandana"],
  ["17-selfie-with-an-apricot-poodle.jpg", "A member taking a selfie with her apricot poodle in a striped sweater"],
  ["18-husky-on-the-bed.jpg", "A member relaxing at home with her husky"],
  ["19-white-dog-on-a-boat.jpg", "A member holding her white dog on a boat"],
  ["20-two-bernedoodles-cuddling.jpg", "Two Bernedoodles cuddling, one resting its head on the other"],
  ["21-on-a-hill-above-the-ocean.jpg", "Two members with their dog on a hill above the ocean"],
  ["22-small-dog-at-sunset.jpg", "A member holding his small dog at sunset"],
  ["23-selfie-with-a-white-dog-indoors.jpg", "A member taking a selfie with her white dog indoors"],
  ["24-two-doodles.jpg", "Two doodles sitting side by side"],
];

function isHere(file: string): boolean {
  return existsSync(join(process.cwd(), "public", FOLDER, file));
}

export function wallPhotos(): Photo[] {
  return WALL.filter(([file]) => isHere(file)).map(([file, alt, position]) => ({ src: `${FOLDER}/${file}`, alt, position }));
}

/** The members' hike, or the picture the site already had until that one is cleared. */
export function heroPhoto(): Photo {
  if (isHere("hike.jpg")) {
    return { src: `${FOLDER}/hike.jpg`, alt: "ThePetSwap community on a hike with their dogs overlooking the ocean" };
  }
  return { src: "/images/petswap-hero.jpg", alt: "Three people walking their dogs across a field" };
}
