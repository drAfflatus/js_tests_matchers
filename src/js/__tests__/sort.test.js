import sortdic from '../sorting';

test('should sort', () => {
  const TrueDict = [
    { name: 'маг', health: 100 },
    { name: 'лучник', health: 80 },
    { name: 'мечник', health: 10 },
  ];

  const FalseDict = [
    { name: 'мечник', health: 10 },
    { name: 'маг', health: 100 },
    { name: 'лучник', health: 80 },
  ];

  const listDict = sortdic([
    { name: 'мечник', health: 10 },
    { name: 'маг', health: 100 },
    { name: 'лучник', health: 80 },
  ]);

  expect(listDict[0]).toEqual(TrueDict[0]);
  expect(listDict[1]).toEqual(TrueDict[1]);
  expect(listDict[2]).toEqual(TrueDict[2]);

  expect(listDict[0]).not.toEqual(FalseDict[0]);
  expect(listDict[1]).not.toEqual(FalseDict[1]);
  expect(listDict[2]).not.toEqual(FalseDict[2]);
});