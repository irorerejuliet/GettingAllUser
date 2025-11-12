import React from 'react'

const Header = () => {
  return (
    <>
              <div className="mb-8">
                <h1 className="text-4xl font-bold text-foreground mb-2">All Users</h1>
                <p className="text-muted-foreground">
                  Total users:{" "}
                  <span className="font-semibold text-foreground">
                    {/* {mockUsers.length} */}
                  </span>
                </p>
              </div>
    </>
  )
}

export default Header
