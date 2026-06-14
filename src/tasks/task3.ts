const COMMENTS_URL = "https://jsonplaceholder.typicode.com/comments";

interface Comment {
  postId: number;
  id: number;
  name: string;
  email: string;
  body: string;
}

const getData = async <T>(url: string): Promise<T> => {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("Something went wrong");
  }
  return await res.json();
};

getData<Comment[]>(COMMENTS_URL).then((data) => {
  data.forEach(({ id, email }) => {
    console.log(`ID: ${id}, Email: ${email}`);
  });
});

/**
 * ID: 1, Email: Eliseo...
 * ID: 2, Email: Jayne_Kuhic...
 * ID: 3, Email: Nikita...
 * ID: 4, Email: Lew...
 * ...
 */
