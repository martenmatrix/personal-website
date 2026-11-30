import Header from './Header';
import LinkDesign from './LinkDesign';
import '../styles/LinkPage.css';

function LinkPage({ title, links }) {
    const displayTitle = title.toLowerCase();

    return (
        <main className="link-page">
            <Header title={displayTitle} />
            <nav aria-label={displayTitle}>
                <ul className="links">
                    {links.map(({ href, title, newTab }, index) => (
                        <li key={href} style={{ animationDelay: `${200 * index}ms` }}>
                            <LinkDesign to={href} target={newTab ? '_blank' : '_self'}>
                                {title.toLowerCase()}
                            </LinkDesign>
                        </li>
                    ))}
                </ul>
            </nav>
        </main>
    );
}

export default LinkPage;
