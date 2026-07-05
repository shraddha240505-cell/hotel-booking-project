export const getHotels = async () => {
  const response = await fetch(
    "https://demohotelsapi.pythonanywhere.com/hotels/"
  );

  const data = await response.json();

  console.log(data);

  return data;
};