const filter = document.querySelector('#destination-filter');
const search = document.querySelector('#destination-search');
const status = document.querySelector('#destination-status');

const normalize = (text) => text.toLocaleLowerCase('vi').normalize('NFD')
  .replace(/\p{M}/gu, '').replace(/đ/g, 'd').trim();

const destinations = [...document.querySelectorAll('#destinations > div')].map((column) => ({
  column,
  title: normalize(column.querySelector('.card-title').textContent)
}));

const filterDestinations = () => {
  const query = normalize(search.value);
  let visible = 0;

  destinations.forEach(({ column, title }) => {
    const matches = title.includes(query);
    column.hidden = !matches;
    if (matches) visible += 1;
  });

  status.textContent = visible ? `${visible} điểm đến` : 'Không tìm thấy điểm đến phù hợp.';
};

search.addEventListener('input', filterDestinations);
filterDestinations();
filter.hidden = false;
