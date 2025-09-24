import { useEffect, useState } from "react";
import { PostData, UpdateData } from "./PostApi";

export const Fields = ({ data, setData, UpdateApiData, setUpdateApiData }) => {
  const [addData, setAddData] = useState({ title: "", body: "" });

  // get the updated Data and add it input field
  useEffect(() => {
    UpdateApiData && setAddData({
      title: UpdateApiData.title || "",
      body: UpdateApiData.body || "",
    })
  }, [UpdateApiData]);


  let isEmpty = Object.keys(UpdateApiData).length === 0;

  //  UpdatePostData function
  const UpdatePostData = async () => {
    try {
      const res = await UpdateData(UpdateApiData.id, addData); // addData  field me add krega updated data ko
      console.log(res);

      setData((prev) => {
        return prev.map((curElem) => {
          return curElem.id === UpdateApiData.id ? res.data : curElem;
        })
      });

      // after adding the the data in the field we nedd to do empty the fields , so
      setAddData({ title: "", body: "" }); // isse fields empty hogi
      setUpdateApiData({}); // isse button change ho jayega Edit to Add

    } catch (error) {
      console.log(error);
    }


  }

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setAddData((prev) => ({ ...prev, [name]: value }));
  };


  const addPostData = async () => {
    const res = await PostData(addData);
    console.log("res", res);

    if (res.status === 200 || res.status === 201) {
      const newData = [...data, res.data];
      setData(newData);
      console.log("Updated data:", newData);
    }


  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const Action = e.nativeEvent.submitter.value;

    if (Action.toLowerCase() === "add") {
      addPostData();
    } else {
      UpdatePostData();
    }

  };



  return (
    <section className="fields-section">
      <form className="fields-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <input
            type="text"
            autoComplete="off"
            id="title"
            name="title"
            placeholder="Add title"
            className="form-input"
            value={addData.title}
            onChange={handleInputChange}
          />
        </div>

        <div className="form-group">
          <input
            type="text"
            autoComplete="off"
            id="body"
            name="body"
            placeholder="Add Posts"
            className="form-input"
            value={addData.body}
            onChange={handleInputChange}
          />
        </div>

        <button type="submit" className="btn add-btn" value={isEmpty ? "ADD" : "Edit"}>{isEmpty ? "ADD" : "Edit"}</button>
      </form>
    </section>
  );
};
