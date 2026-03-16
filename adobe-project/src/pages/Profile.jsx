const Profile = () => {
  const profileImageUrl = "https://i.imgur.com/k9b6o3E.jpeg";

  return (
    <div style={{width: "100%", height: "100%", background: "#f7f7f7"}}>

      {/* Top White Header */}
      <div style={{
        background: "#fff",
        padding: "16px",
        borderBottom: "1px solid #eee"
      }}>
        <h2 style={{
          fontSize: "16px",
          fontWeight: "600",
          margin: 0
        }}>
          Account Settings
        </h2>
      </div>

      {/* Profile Content */}
      <div style={{padding: "20px"}}>

        {/* Avatar + Info */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "12px"
        }}>

          {/* Avatar */}
          <div style={{position: "relative"}}>
            <img
              src={profileImageUrl}
              alt="profile"
              style={{
                width: "60px",
                height: "60px",
                borderRadius: "50%",
                objectFit: "cover"
              }}
            />

            {/* Camera Icon */}
            <div style={{
              position: "absolute",
              bottom: "0",
              right: "0",
              background: "#6c25ff",
              width: "20px",
              height: "20px",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}>
              <svg viewBox="0 0 24 24" fill="white" width="10">
                <path d="M12 9a3 3 0 100 6 3 3 0 000-6zm-7.6 1L3 11.4V19a2 2 0 002 2h14a2 2 0 002-2v-7.6l-1.4-1.4H15l-1-2h-4l-1 2H4.4z"/>
              </svg>
            </div>
          </div>

          {/* Name + Email */}
          <div>
            <h3 style={{
              margin: 0,
              fontSize: "15px",
              fontWeight: "600"
            }}>
              Marry Doe
            </h3>

            <p style={{
              margin: 0,
              fontSize: "13px",
              color: "#444"
            }}>
              Marry@Gmail.Com
            </p>
          </div>
        </div>

        {/* Description */}
        <p style={{
          marginTop: "16px",
          fontSize: "13px",
          color: "#666",
          lineHeight: "1.6"
        }}>
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing
          Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut
          Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>

        {/* Dotted Line */}
        <div style={{
          borderBottom: "1px dashed #ccc",
          marginTop: "20px"
        }}></div>

      </div>
    </div>
  );
};