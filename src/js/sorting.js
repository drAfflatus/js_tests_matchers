export default function sortdic(listObj) {
  return listObj.sort((a, b) => b.health - a.health);
}