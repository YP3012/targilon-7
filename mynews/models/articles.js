let articles = [
  {
    id: 1,
    title: 'My cake',
    author: 'John Doe',
    published: 'February 11, 2024',
    content: 'Lorem ipsum',
  },
  {
    id: 2,
    title: 'Second article',
    author: 'Jane Doe',
    published: 'March 1, 2024',
    content: 'More text here',
  },
];

const getAll = () => articles;

const getById = (id) => articles.find((a) => a.id == id);

const add = ({ title, author, published, content }) => {
  const nextId = articles.length ? Math.max(...articles.map((a) => a.id)) + 1 : 1;
  const newArticle = { id: nextId, title, author, published, content };
  articles.push(newArticle);
  return newArticle;
};

const update = (id, patch) => {
  const idx = articles.findIndex((a) => a.id == id);
  if (idx === -1) return null;

  articles[idx] = {
    ...articles[idx],
    ...patch,
    id: articles[idx].id, // never let client change id
  };

  return articles[idx];
};

const remove = (id) => {
  const idx = articles.findIndex((a) => a.id == id);
  if (idx === -1) return false;
  articles.splice(idx, 1);
  return true;
};

module.exports = { getAll, getById, add, update, remove };
