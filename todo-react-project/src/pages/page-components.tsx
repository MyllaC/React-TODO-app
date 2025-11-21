import Badge from "../components/badge";
import Button from "../components/button";
import ButtonIcon from "../components/button-icon";
import Card from "../components/card";
import Container from "../components/container";
import Icon from "../components/icon";
import InputCheckbox from "../components/input-checkbox";
import InputText from "../components/input-text";
import Skeleton from "../components/skeleton";
import Text from "../components/text";
import TrashIcon from "../assets/icons/trash.svg?react";


export default function PageComponents() {
    return (
    <Container>
    <div className="grid gap-3">
      <div className="flex flex-col gap-2">
      <Text variant="body-md">Hello world!</Text>
      <Text variant="body-md-bold">Hello world!</Text>
      <Text variant="body-sm-bold">Hello world!</Text>
      <Text variant="body-sm-bold" className="text-pink-dark">Hello world!</Text>
      </div>

      <div className="flex gap-1">
        <Icon svg={TrashIcon} animate className="fill-pink-base" />
        <Badge variant="primary">2 de 5</Badge>
        <Badge variant="secondary">5</Badge>
      </div>
      <div className="flex gap-1">
        <Badge variant="secondary">5</Badge>
        <Badge variant="primary">2 de 5</Badge>
        <Badge loading>teste</Badge>
      </div>
      <div className="flex gap-1">
        <Button icon={TrashIcon}>teste</Button>
        <ButtonIcon icon={TrashIcon} variant="primary" />
        <ButtonIcon icon={TrashIcon} variant="secondary" />
        <ButtonIcon icon={TrashIcon} variant="tertiary" handling />  
        <ButtonIcon icon={TrashIcon} variant="primary" loading />
      </div>
      <div>
        <Card size="md" />
        <Card>
          <InputText />
        </Card>
        
        <InputCheckbox />
      </div>

      <div>
        <Skeleton className="h-6" />
        <Skeleton className="h-6" />
        <Skeleton className="w-96" />
      </div>
    </div>
    </Container>
  )
}