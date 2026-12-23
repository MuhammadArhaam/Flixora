export const uniqueById = (items) => items.filter((item, index) =>
  items.findIndex((candidate) => candidate.id === item.id) === index
);

export const sumBy = (items, selector) => items.reduce(
  (total, item) => total + Number(selector(item) || 0),
  0
);

export const mergeUnique = (...arrays) => uniqueById(arrays.flat());
