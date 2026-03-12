import { memo, useCallback } from "react";

const Avatar = memo(({ player, layout, onClickAvatar }) => {
    const handleClick = useCallback(() => {
      onClickAvatar(player);
    }, [onClickAvatar, player]);
  
    return (
      <div onClick={handleClick} className={layout.avatar}>
        <div
          className="
        rounded-full w-full h-full p-1 overflow-hidden border-2 border-white
        bg-center bg-cover
      "
        // style={{
        //   backgroundImage: `url('/assets/images/png/Player-bg-img.png')`,
        // }}
        >
          {player?.fantasyPlayer?.image ? (
            <img
              src={player.fantasyPlayer.image}
              alt={player?.name}
              className="w-full h-full object-cover scale-110"
            />
          ) : (
            <img
              src="/assets/images/png/jersey.png"
              alt="player"
              className="w-full h-full"
            />
          )}
        </div>
      </div>
    );
  });
  Avatar.displayName = "Avatar";

  export default Avatar;