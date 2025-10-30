// miPrograma
// -> alloc = my_custom_alloc

// memory sanitizier
function my_custom_alloc(size) {
    print("se reservo " + size)
    alloc(size)
}

// - Object (sin ciclo de vida definido)
//     - RefCounted -> contador de referencias, cuando el contador es 0, se libera la memoria
//     - Node (MainSceneTree -> add_child(): ready, remove_child -> orphans, queue_free, free())
//         - notifications (si es que esta en el SceneTree, si es orphan no)
//             NOTIFICATION_PROCESS
//             NOTIFICATION_READY



function asd() { 
    {
        // Pseudo codigo
        //   memoria.reservame(64 bytes) => alloc(size: int): addreess 
        var C = "cccc" 

    }; // memoria.liberar(64 bytes) => free (address: usize): void
    // 32bit, 64 bits
    //  -> 32bit = capacity 0 a 2^32 (~4GB)
    //  -> 64bit = capacity 0 a 2^64 (=18446744073GB) .x86_64 linux, win64, 

    var B = "asd"; 
    return C 
}

var A = "asd"



// Cíclos de vida:

// Global - se puede acceder a la variable desde cualquier parte.
// Local - se puede acceder a la variable solo dentro de su contexto. (liberadas de memoria cuando termina de ejecutarse ese contexto)




// Al declarar una variable le pedimos a la memoria reservar cierto espacio y cuando finaliza el contexto de la variable liberamos ese espacio 

// alloc(size:int): address 
// free(address): void