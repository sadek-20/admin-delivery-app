import React, { useEffect, useState } from "react";
import { assets } from "../assets/assets";
import axios from "axios";
import { toast } from "react-toastify";
const Add = () => {
  const [image, setImage] = useState(false);
  const [data, setDate] = useState({
    name: "",
    description: "",
    price: 0,
    category: "Salad",
  });

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;

    setDate((data) => ({ ...data, [name]: value }));
  };

  useEffect(() => {
    console.log(data);
  }, [data]);

  const submitHandler = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("image", image);
    formData.append("name", data.name);
    formData.append("description", data.description);
    formData.append("price", data.price);
    formData.append("category", data.category);

    try {
      const { data } = await axios.post("/api/food/add", formData);
      console.log(data);

      setDate({
        name: "",
        description: "",
        price: 0,
        category: "Salad",
      });
      setImage(false);
      toast.success(data.message);
    } catch (error) {
      console.log(error);
      toast.error(data.message);
    }
  };

  return (
    <div className="w-[70%] ml-[max(5vw,25px)] text-md">
      <form className="flex flex-col gap-5" onSubmit={submitHandler}>
        <div className="flex flex-col gap-2">
          <p>Upload Image</p>
          <label htmlFor="image" name="image" onChange={onChangeHandler}>
            <img
              src={image ? URL.createObjectURL(image) : assets.upload_area}
              alt=""
              className="w-[120px]"
            />
          </label>
          <input
            onChange={(e) => setImage(e.target.files[0])}
            type="file"
            id="image"
            hidden
            required
          />
        </div>

        <div className="flex flex-col gap-2 w-[max(40%,280px)]">
          <p>Product Name</p>
          <input
            type="text"
            placeholder="Type here"
            name="name"
            required
            className="p-2.5 border outline-none"
            onChange={onChangeHandler}
            value={data.name}
          />
        </div>

        <div className="flex flex-col gap-2 w-[max(40%,280px)]">
          <p>Product Description</p>
          <textarea
            type="text"
            name="description"
            id=""
            placeholder="write content here"
            required
            rows="6"
            className="p-2.5 border outline-none"
            onChange={onChangeHandler}
            value={data.description}
          ></textarea>
        </div>
        <div className="flex gap-7">
          <div>
            <p>Product Category</p>
            <select
              name="category"
              id=""
              className="max-w-[120px] p-2.5 border outline-none"
              onChange={onChangeHandler}
              value={data.category}
            >
              <option value="Salad">Salad</option>
              <option value="Rolls">Rolls</option>
              <option value="Deserts">Deserts</option>
              <option value="Sandwich">Sandwich</option>
              <option value="Cake">Cake</option>
              <option value="Pure Veg">Pure Veg</option>
              <option value="Noodles">Noodles</option>
              <option value="Pasta">Pasta</option>
            </select>
          </div>
          <div>
            <p>Product Price</p>
            <input
              type="number"
              placeholder="$34"
              name="price"
              onChange={onChangeHandler}
              required
              className="max-w-[120px] p-2.5 border outline-none"
            />
          </div>
        </div>
        <button
          type="submit"
          className="max-w-[120px] rounded-sm border-none cursor-pointer p-2.5 bg-black text-white"
        >
          Add
        </button>
      </form>
    </div>
  );
};

export default Add;
