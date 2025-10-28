import axios from "axios";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

const List = () => {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchList = async () => {
    try {
      setLoading(true);
      if (loading) {
      }

      const { data } = await axios.get("/api/food/list");
      setList(data.message);
      setLoading(false);
    } catch (error) {
      console.log(error);
      toast.error(data.message);
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  return (
    <div>
      <p>All Foods List</p>
      <div>
        <div>
          <b>Image</b>
          <b>Name</b>
          <b>Category</b>
          <b>Price</b>
          <b>Action</b>
        </div>
        {list.map((item, index) => {
          return (
            <div key={index}>
              <img src={item.image} alt={item.name} width="100" />
              <p>{item.name}</p>
              <p>{item.category}</p>
              <p>{item.price}</p>
              <button onClick={() => handleDelete(item._id)}>Delete</button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default List;
