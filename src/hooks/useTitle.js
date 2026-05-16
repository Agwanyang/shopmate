import { useEffect } from "react";

export const useTitle = (title) => {

  useEffect(() => { 
    document.title = `${title} | The Shopping Cart`
  }, [title]);

  return null;
}
