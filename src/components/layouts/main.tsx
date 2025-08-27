import { NavLink, Outlet } from 'react-router';

const MainLayout = () => {
  return (
    <>
      <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur">
        <nav className="mx-auto max-w-screen-lg px-4">
          <div className="flex h-14 items-center justify-between">
            <div className="text-lg font-semibold">My App</div>
            <ul className="flex items-center gap-4">
              <li>
                <NavLink
                  to="/"
                  end
                  className={({ isActive }) =>
                    [
                      "inline-flex items-center rounded-md px-3 py-1.5 text-sm transition",
                      "hover:bg-gray-100 hover:text-gray-900",
                      isActive
                        ? "bg-gray-900 text-white shadow"
                        : "text-gray-600"
                    ].join(" ")
                  }
                >
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/running-clock"
                  end
                  className={({ isActive }) =>
                    [
                      "inline-flex items-center rounded-md px-3 py-1.5 text-sm transition",
                      "hover:bg-gray-100 hover:text-gray-900",
                      isActive
                        ? "bg-gray-900 text-white shadow"
                        : "text-gray-600"
                    ].join(" ")
                  }
                >
                  Running Clock
                </NavLink>
              </li>
            </ul>
          </div>
        </nav>
      </header>
      <main className="mx-auto min-h-screen max-w-screen-lg px-4 py-8">
        <Outlet />
      </main>
    </>
  );
};

export default MainLayout;
