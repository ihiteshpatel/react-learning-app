function Footer({ year, website }) {
    return (
        <footer className="footer">
            <div className="container">
                <p>{year} {website}</p>
            </div>
        </footer>
    );
}

export default Footer;