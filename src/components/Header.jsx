import Button from "@mui/material/Button";

const Header = () => {
  return (
    <div className="w-full bg-white overflow-hidden flex items-center justify-end h-[10%]">
      <button className="btn mr-4 ">
        {" "}
        <a href="/">Home</a>
      </button>

      <button className="btn mr-4 ">
        {" "}
        <a href="/AddShow">Add Show</a>
      </button>

      <button className="btn mr-4 ">Wishlist</button>
      <button className="btn mr-4 ">My Shows</button>
    </div>
  );
};

export default Header;
