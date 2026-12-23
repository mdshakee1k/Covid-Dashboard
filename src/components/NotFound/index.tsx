import type { JSX } from 'react';
import {
    HomeLink,
    NotFoundContainer,
    NotFoundContent,
    NotFoundImage,
    NotFoundMessage,
    NotFoundTitle,
} from './styledComponent.ts';

const NotFound = (): JSX.Element => (
    <NotFoundContainer>
        <NotFoundContent>
            <NotFoundImage
                src="https://res.cloudinary.com/dzfr8ujso/image/upload/v1650906728/notfound_okkgyt.png"
                alt="Page not found"
            />
            <NotFoundTitle>PAGE NOT FOUND</NotFoundTitle>
            <NotFoundMessage>
                we are sorry, the page you requested could not be found
            </NotFoundMessage>
            <HomeLink to="/">Home</HomeLink>
        </NotFoundContent>
    </NotFoundContainer>
);

export default NotFound