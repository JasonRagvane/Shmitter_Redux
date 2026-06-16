import { changeStats } from "../actions/statsActions";
import Avatar from "./Avatar";
import { useSelector, useDispatch } from "react-redux";

const Stats = () => {
  const { name } = useSelector((state) => state.user);
  const { followers, following } = useSelector((state) => state.stats);
  const dispatch = useDispatch();

  return (
    <div className="user-stats">
      <div>
        <Avatar />
        {name}
      </div>
      <div className="stats">
        <div
          onClick={() => {
            dispatch(changeStats("followers", 1));
          }}
          onContextMenu={(e) => {
            e.preventDefault();
            dispatch(changeStats("followers", -1));
          }}
        >
          Followers: {followers}
        </div>
        <div
          onClick={(e) => {
            dispatch(changeStats("following", 1));
          }}
          onContextMenu={(e) => {
            e.preventDefault();
            dispatch(changeStats("following", -1));
          }}
        >
          Following: {following}
        </div>
      </div>
    </div>
  );
};

export default Stats;
