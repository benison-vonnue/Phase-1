const fetchAllPosts = async () => {
  try {
    const resp = await fetch(
      "https://jsonplaceholder.typicode.com/posts?_limit=20",
    );
    const data = await resp.json();
    return data;
  } catch (err) {
    console.error(err);
  }
};

const fetchRecentPosts = async () => {
  try {
    const data = await fetchAllPosts();
    return data.splice(-3, 3);
  } catch (err) {
    console.error(err);
  }
};

const fetchUsers = async () => {
  try {
    const resp = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = resp.json();
    return data;
  } catch (err) {
    console.error(err);
  }
};

const usersData = async () => {
  try {
    const data = await fetchUsers();
    const cleanData = data.map((user) => {
      const { id, name, username, email, phone } = user;
      const imgSrc = `https://picsum.photos/id/${120 + id}/800/800`;
      return { id, name, username, imgSrc };
    });
    return cleanData;
  } catch (err) {
    console.error(err);
  }
};

export { fetchRecentPosts, fetchAllPosts, usersData };
