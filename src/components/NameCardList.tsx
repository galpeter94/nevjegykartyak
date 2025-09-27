import { Container } from "./Container";
import {NameCard, NameCardProps} from "./NameCard"



export const users: NameCardProps[] = [
    {
        img:"https://randomuser.me/api/portraits/men/36.jpg",
        name: "Nagy Péter",
        //p: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam tincidunt congue enim, ut porta lorem lacinia consectetur.",
        //li: "Java, Mava, Haha"
        children:<>
            <p>Őszintének tartom magam.</p>
            <p>Toszás, emberek becsapása</p>
        </>
    },
     {   img:"https://randomuser.me/api/portraits/women/26.jpg",
        name: "Kiss Ilona",
        //p: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam tincidunt congue enim, ut porta lorem lacinia consectetur.", 
        //li: "Puli, Buli, Huli"
         children:<>
            <p>Szeretem az állatokat, a pici nyuszikat főleg</p>
            <p>Hehe</p>
        </>
    }
];

type NameCardListProps = {
    array: NameCardProps[];
}

export const NameCardList = ({array}:NameCardListProps) => {
    return <Container>
        {array.map(({name, ...rest})=> 
        <NameCard {...rest} key={name} name={name}/> 

        )}
    </Container>
}