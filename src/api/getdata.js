export const getData = async (searchWord, page) => {
  try {
    const result = await fetch(
      `https://pixabay.com/api/?key=55316744-d36208193e3c53252b47581ad&image_type=photo&orientation=horizontal&q=${searchWord}&page=${page}&per_page=12`,
    );
    if (!result.ok) {
      throw new Error(`there is mistake in request`);
    }
    return await result.json();
  } catch (error) {
    console.error(error);
    
  }
};
